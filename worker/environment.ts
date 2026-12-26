export interface Environment {
  readonly ASSETS: Fetcher;
  readonly EMAIL: SendEmail;
  readonly ENQUIRY_INBOX: string;
  readonly TURNSTILE_SECRET_KEY: string;
}
