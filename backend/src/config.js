import os from 'node:os';
import path from 'node:path';

const backendDir = path.resolve(import.meta.dirname, '..');
const ENVIRONMENTS = ['development', 'test', 'production'];

// Tests set their own values, so a developer's real keys can never be picked up by a test run.
if (process.env.NODE_ENV !== 'test') {
  try {
    process.loadEnvFile(path.join(backendDir, '.env'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

const isWebAddress = value =>
  URL.canParse(value) && /^https?:$/.test(new URL(value).protocol);

export const loadConfig = source => {
  const problems = [];
  const read = name => source[name]?.trim() || undefined;
  const check = (isValid, problem) => {
    if (!isValid) problems.push(problem);
  };

  // Unset means production, so the local-only shortcuts are off unless asked for.
  const env = read('NODE_ENV') ?? 'production';
  const port = Number(read('PORT') ?? 4161);
  const databaseUrl = read('MONGO_URI') ?? '';
  const jwtSecret = read('JWT_SECRET') ?? '';
  const frontendUrl = (read('FRONTEND_URL') ?? '').replace(/\/+$/, '');
  const isProduction = env === 'production';

  check(
    ENVIRONMENTS.includes(env),
    `NODE_ENV must be one of ${ENVIRONMENTS.join(', ')}`
  );
  check(Number.isInteger(port) && port > 0, 'PORT must be a positive number');
  check(
    /^mongodb(\+srv)?:\/\//.test(databaseUrl),
    'MONGO_URI must be a MongoDB address'
  );
  check(jwtSecret.length >= 32, 'JWT_SECRET must be at least 32 characters');
  check(isWebAddress(frontendUrl), 'FRONTEND_URL must be a web address');

  /** A service is used when all its keys are set. Production needs every service. */
  const isConfigured = (service, keys) => {
    const missing = keys.filter(key => !read(key));
    check(
      missing.length === 0 || (missing.length === keys.length && !isProduction),
      `${service} is missing ${missing.join(', ')}`
    );
    return missing.length === 0;
  };

  const hasEmail = isConfigured('Email', ['SMTP_EMAIL', 'SMTP_PASSWORD']);
  const hasCloudinary = isConfigured('Cloudinary', [
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
  ]);

  if (problems.length > 0) {
    throw new Error(
      `Invalid environment settings:\n- ${problems.join('\n- ')}`
    );
  }

  return {
    env,
    isProduction,
    port,
    databaseUrl,
    jwtSecret,
    frontendUrl,
    // Only read by the seed.
    tmdbApiKey: read('TMDB_API_KEY'),
    mail: {
      mode: hasEmail ? 'smtp' : 'console',
      user: read('SMTP_EMAIL'),
      password: read('SMTP_PASSWORD'),
    },
    storage: {
      mode: hasCloudinary ? 'cloudinary' : 'local',
      directory:
        env === 'test'
          ? path.join(os.tmpdir(), 'moviemints-test-uploads')
          : path.join(backendDir, 'uploads'),
      cloudName: read('CLOUDINARY_CLOUD_NAME'),
      apiKey: read('CLOUDINARY_API_KEY'),
      apiSecret: read('CLOUDINARY_API_SECRET'),
    },
  };
};

export const config = loadConfig(process.env);
