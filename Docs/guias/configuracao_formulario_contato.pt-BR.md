🌐 **Language / Idioma:** [English](configuracao_formulario_contato.md) | **Português (PT-BR)**

# Configuração do Formulário de Contato (Web3Forms)

[← Voltar ao Índice Docs](../README.pt-BR.md)

## Configuração em `src/js/app.js`

Defina sua **Access Key** pública do [Web3Forms](https://web3forms.com) em `CONTACT_FORM_CONFIG`:

```js
const CONTACT_FORM_CONFIG = {
  web3formsAccessKey: 'sua-access-key-aqui'
};
```

## Segurança e Fallback Automático

- **Identificador client-side:** A `access_key` do Web3Forms é pública e serve apenas para roteamento do formulário, sem dar acesso à conta ou e-mail.
- **Anti-spam:** Inclui campo *honeypot* oculto e validação acessível (`:user-invalid` + `aria-invalid`).
- **Fallback automático:** Quando `web3formsAccessKey` estiver vazio ou houver erro de rede, o formulário abre o cliente de e-mail padrão via `mailto:`.
