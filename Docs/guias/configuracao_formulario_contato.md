🌐 **Language / Idioma:** **English** | [Português (PT-BR)](configuracao_formulario_contato.pt-BR.md)

# Contact Form Setup (Web3Forms)

[← Back to Docs Index](../README.md)

## Configuration in `src/js/app.js`

Set your public [Web3Forms](https://web3forms.com) **Access Key** inside `CONTACT_FORM_CONFIG`:

```js
const CONTACT_FORM_CONFIG = {
  web3formsAccessKey: 'your-access-key-here'
};
```

## Security & Fallback Behavior

- **Client-side identifier:** The Web3Forms `access_key` is a public form routing key and does not expose email credentials or account access.
- **Anti-spam:** Includes a hidden honeypot field and accessible validation (`:user-invalid` + `aria-invalid`).
- **Automatic fallback:** If `web3formsAccessKey` is empty or the network request fails, the form automatically opens the user's default email client via `mailto:`.
