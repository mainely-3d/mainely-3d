# Launching mainely-3d.com

What's in this folder:

- `site/index.html` is the whole website.
- `netlify/edge-functions/lab.js` is the small server piece that lets the Mainely 3D Lab talk to Claude.
- `netlify.toml` tells Netlify where everything is.
- `site/shop/items.json` is the list of pieces in the Shop & gallery tab. Product photos go in `site/shop/`.

Plan on about an hour the first time. Nothing here needs coding.

---


## 1. Buy the domain

1. Go to a registrar such as Cloudflare, Porkbun or Namecheap.
2. Search **mainely-3d.com** and check the spelling: m-a-i-n-e-l-y, then a dash.
3. Buy just the domain. Skip any hosting, website builder or email bundles.

## 2. Put the files on GitHub

The Lab's server piece only deploys when Netlify builds from a repository, so use GitHub rather than drag-and-drop.

1. Make a free account at github.com.
2. Click **New repository** and name it `mainely3d`. Private is fine.
3. Click **uploading an existing file**, then drag in everything inside this folder (`site`, `netlify`, `netlify.toml`, `LAUNCH.md`).
4. Click **Commit changes**.

## 3. Create the site on Netlify

1. Make a free account at netlify.com. Signing in with GitHub is easiest.
2. Click **Add new site**, then **Import an existing project**, then **GitHub**, and pick `mainely3d`.
3. Leave the build settings as they are, since `netlify.toml` handles them, and click **Deploy**.

Netlify gives you a temporary address like `something.netlify.app` you can test with.

## 4. Turn on order emails

1. In Netlify, open the site, then **Forms**, then **Enable form detection**.
2. Go to **Deploys**, then **Trigger deploy**, then **Deploy site**, so Netlify finds the order form.
3. Go to **Site configuration**, then **Notifications**, then **Emails and webhooks**.
4. Under form submission notifications, click **Add notification**, then **Email notification**.
5. Set Event to **New form submission**, Form to **order**, and Email to **spencer.k.ducharme@gmail.com**.

Every custom order and every "Send this to Mainely 3D" from the Lab now emails you. The email includes:

- the customer's name, phone and email
- their idea, notes and details
- the uploaded photos as attachments or links
- for Lab models, the 3D model data and a snapshot

You can also see every submission under **Forms** in Netlify.

## 5. Turn on the Mainely 3D Lab

The Lab uses the Claude API. You pay per use, which is usually a few cents or less per idea. Check current prices at anthropic.com/pricing.

1. Go to **console.anthropic.com** and make an account.
2. Under **Billing**, add a payment method and buy a small amount of credit to start.
3. Under **Limits**, set a monthly spend limit you're comfortable with. This caps your cost even if the site gets busy.
4. Under **API Keys**, click **Create Key** and copy it. You'll only see it once.
5. In Netlify, go to **Site configuration**, then **Environment variables**, then **Add a variable**:
   - Key: `ANTHROPIC_API_KEY`
   - Value: paste the key
   - Scopes: make sure **Functions** is included
6. Redeploy: **Deploys**, then **Trigger deploy**.

Never paste the key anywhere else: not in the website files, not in GitHub, not in an email.

Until the key is added, the site works fine. The Lab will say it can't run, and customers can still use the order form.

## 6. Connect mainely-3d.com

1. In Netlify, go to **Domain management**, then **Add a domain**, and enter `mainely-3d.com`.
2. Netlify shows you the DNS records or nameservers to use. Copy them into your registrar's DNS settings.
3. Wait from a few minutes up to a few hours. Netlify turns on HTTPS (the padlock) automatically.
4. Add `www.mainely-3d.com` too, so both addresses work.

## 7. Test before you tell anyone

- Open the site on your phone and on a computer.
- Send a custom order with a photo and make sure the email arrives. Check your spam folder the first time and mark it "not spam".
- Run an idea through the Lab, then send it, and make sure that email arrives too.

## 8. Shop & gallery

The **Shop** tab reads `site/shop/items.json`. Each piece is one block in the list. Copy this template, fill it in, and put a comma between blocks:

```json
[
  {
    "id": "LOB-01",
    "title": "Lobster fidget keychain",
    "status": "for-sale",
    "price": "$12",
    "qty": 6,
    "category": "Business merch & swag",
    "size": "7 cm",
    "colors": "Red and white",
    "description": "Clicky, wiggly and built to survive a pocket.",
    "photos": ["shop/lobster-1.jpg", "shop/lobster-2.jpg"]
  }
]
```


- **status**: `for-sale` (shows a Request to buy button), `sold` (shows Sold out and an Ask us to print another button) or `custom` (gallery piece with a Want one like this? button, no price).
- **qty**: how many you have. Set it to `0` and the piece shows Sold out automatically.
- **photos**: upload square-ish JPGs (about 1200 px, under 500 KB each) into `site/shop/` and list their names. The first one is the cover; customers swipe for the rest.
- **category** (optional): if it matches one of the order form's print types, Want one like this? picks that type for the customer.
- **"hidden": true** takes a piece off the page without deleting it.
- Everything except **title** is optional. Quotes and commas matter: if the Shop tab shows "New pieces are on the printer" when you have items, paste the file into jsonlint.com to find the typo.

Requests to buy arrive in the same email as custom orders, marked **Shop: request to buy**, with the piece, quantity and pickup or shipping preference. Nobody pays on the site: you reply to arrange payment (Venmo, Square invoice, cash at pickup, whatever you like).



Lab orders now also include the model as an **.stl file attachment**, ready to open in Bambu Studio.

## Making changes later

Edit `site/index.html` on GitHub, or ask Claude to and upload the new file. Netlify republishes on its own within a minute.
