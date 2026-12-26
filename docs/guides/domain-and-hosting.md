# Buying the domain and putting the site on Cloudflare

For the owner. Menu names were checked in Cloudflare's documentation on 2026-12-26; Cloudflare sometimes renames them.

| Part                       | When                                    | Who                   |
| -------------------------- | --------------------------------------- | --------------------- |
| A. Account                 | Any time                                | You                   |
| B. Domain                  | Any time, the earlier the better        | You                   |
| C. Email                   | After B                                 | You                   |
| D. Spam protection         | Before the first real test of the forms | You                   |
| E. Putting the site online | When the site is built                  | You, with Claude Code |
| F. Launch checks           | Launch day                              | You, with Claude Code |

Your email addresses and the spam key live in one file, `.env`, in the project folder. Create it once:

1. In a terminal: `cd ~/projects/sigisgenea-presentation && cp .env.example .env`
2. Open `.env` in your editor and replace the example values. The file explains each one.
3. The booking, Facebook and tracking lines start with `#`, which switches them off. Remove the `#` when you have the value.
4. If an address changes later, change it only there and run `npm run deploy`.

**Never paste passwords, card details or secret keys into a chat with Claude, into an email or into a project file.**

## A. Create the Cloudflare account

1. Open https://dash.cloudflare.com/sign-up, enter your email and a strong password, and select **Create Account**. Use an email address you will keep for years: whoever controls it controls the site.
2. Open the email from Cloudflare and confirm your address.
3. In your profile, turn on **two-factor authentication** and keep the recovery codes somewhere safe, not only on your computer.
4. Stay on the **Free** plan. You do not need a paid plan for this site.

## B. Buy the domain

`.com` is the best choice for clients in several countries. Suggested name: `sigisgenealogia.com`, not registered when checked on 2026-12-26.

1. In the Cloudflare dashboard, open **Register domains**.
2. Search for the name. Check the spelling letter by letter: genea**l**ogia, not "geneologia".
3. Select **Purchase**.
4. Choose the number of years. Check the yearly price shown before you pay. Other websites reported about 11 US dollars a year for `.com` in December 2026.
5. Enter your real contact details. Cloudflare hides them from the public register by default, as far as the registry allows.
6. Pay, and leave **Auto-renew** on, so you do not lose the domain by accident.
7. **Open the verification email and confirm your address.** If you do not, the domain is suspended and the site stops working.

Good to know:

- A domain bought at Cloudflare must use Cloudflare's name servers. That is what this site needs anyway.
- Names with letters such as `ă` or `é` are not possible there.
- If you want a `.ro` as well, search for it first. If Cloudflare does not sell it, buy it from a Romanian registrar and forward it to the `.com`. It is not necessary for launch.

### If you buy the domain somewhere else

1. In Cloudflare, open **Domains** and select **Onboard a domain**. Enter the name and choose the **Free** plan.
2. Cloudflare shows two name servers. At the company where you bought the domain, replace the existing name servers with these two.
3. Wait until Cloudflare shows the domain as **Active**. This can take up to a day.

## C. Set up email

This lets the forms reach you, and gives you an address such as `contact@sigisgenealogia.com`.

### Receive email

1. Open **Compute > Email Service > Email Routing** and select **Onboard Domain**. Choose the domain and select **Done**.
2. Under **Destination addresses**, enter the mailbox you already read every day.
3. Open the email Cloudflare sends there and select **Verify email address**.
4. In **Email Routing**, create a routing rule: `contact@` your domain goes to that mailbox.
5. From another address, send a test message to `contact@` your domain. Check the spam folder too.

### Let the site send you the forms

1. Open **Compute > Email Service > Email Sending** and select **Onboard Domain**. Choose the domain and select **Done**.
2. The changes usually work within 15 minutes, but can take 24 hours.

On the free plan, the site can send email only to addresses you verified above. That is enough, because the forms only write to you.

**Replying to clients:** Email Routing only receives. When you reply, clients see your normal mailbox address. To reply as `contact@` your domain you need a separate mailbox service, usually paid.

## D. Create the spam protection keys

1. Open **Turnstile** and select **Add widget**.
2. Name: `SIGIS website`. Region: **Rest of World**. Hostname: your domain. Mode: **Managed**.
3. Select **Create**. You get two keys:
   - The **site key** is public. Put it in `.env` as `TURNSTILE_SITE_KEY`.
   - The **secret key** is private. Put it in `.env` as `TURNSTILE_SECRET_KEY`.

## E. Put the site online

Do this when the site is built. Run the commands in a terminal, in the project folder:

1. Go to the project: `cd ~/projects/sigisgenea-presentation`
2. Connect your computer to Cloudflare: `npx wrangler login`. A browser opens; select **Allow**.
3. Publish: `npm run deploy`. The first time, you get a temporary address ending in `workers.dev`.
4. Your email addresses and the spam key are taken from `.env` when you publish. If one is missing, the command stops and says which.
5. Check the temporary address on your computer and phone, in all four languages.
6. Connect the domain. Ask Claude Code to add it to the site's settings, then run `npm run deploy` again. Or do it in the dashboard: open the Worker, then **Settings > Domains & Routes > Add > Custom Domain**, and enter your domain. Cloudflare creates the security certificate (https) itself.
7. Make `www` work too:
   - In the domain's **DNS** page, add a record: type `AAAA`, name `www`, address `100::`, **Proxied**.
   - In **Rules**, create a redirect rule from the template **Redirect from WWW to root**.

### Later changes

After every text or code change, run `npm run deploy` again. If something goes wrong, open the Worker's **Deployments** page and roll back to the previous version.

## F. Launch checks

On launch day, change `isLaunched` to `true` in `src/site.ts` and publish. This lets search engines in and starts the visitor tracking. If text, example addresses or test keys are still missing, publishing stops and lists them.

- [ ] The domain opens with https, with and without `www`
- [ ] No text in [brackets] remains, and native speakers have checked the translations
- [ ] You received one test message from each form: families, law firms, reviews
- [ ] A test booking works
- [ ] Your test visit appears in the tracking dashboard
- [ ] The privacy page is complete
- [ ] You confirmed that the pictures in the collage may be published
- [ ] The site is no longer hidden from search engines, and the `workers.dev` address is switched off
- [ ] The domain is added to Google Search Console, and the site is linked from the Facebook page

## If something does not work

| Problem                               | What to check                                                                                                                |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| The domain does not open              | Did you confirm the verification email (B7)? Is the domain **Active**?                                                       |
| The form says it could not send       | Is your mailbox verified (C)? Is **Email Sending** set up?                                                                   |
| Form emails do not arrive             | The spam folder, then the activity page in **Email Service**                                                                 |
| The spam check fails                  | Is the domain listed in the Turnstile widget? Is the secret key in `.env`, and did you run `npm run deploy` after adding it? |
| `wrangler` says you are not logged in | Run `npx wrangler login` again                                                                                               |

## Sources

- https://developers.cloudflare.com/registrar/get-started/register-domain/
- https://developers.cloudflare.com/registrar/faq/
- https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/
- https://developers.cloudflare.com/email-service/get-started/route-emails/
- https://developers.cloudflare.com/email-service/get-started/send-emails/
- https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/
- https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-www-to-root/
- `.com` price, not from Cloudflare: https://frontdeskreview.com/software/domain-registrars/cloudflare-registrar/
