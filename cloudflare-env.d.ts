declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    CONTACT_DATA_KEY: string;
    OWNER_EMAIL: string; ADMIN_PASSWORD_HASH: string;
  }
}

