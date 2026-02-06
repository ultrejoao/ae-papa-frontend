## Implementação de Recuperação de Senha

### Resumo
Foi implementado um sistema completo de recuperação de senha no projeto Angular, seguindo o padrão visual e estrutural existente da tela de login.

---

## Componentes Criados

### 1. **AuthService** - Novos Métodos
Arquivo: `src/app/services/auth.service.ts`

Foram adicionados três novos métodos:

```typescript
/**
 * Solicitar recuperação de senha
 */
requestPasswordReset(email: string): Observable<any> {
  return this.http.post<any>(`${API_URL}/forgot-password`, { email });
}

/**
 * Validar token de redefinição de senha
 */
validateResetToken(token: string): Observable<any> {
  return this.http.post<any>(`${API_URL}/validate-reset-token`, { token });
}

/**
 * Redefinir senha com token
 */
resetPassword(token: string, password: string, password_confirmation: string): Observable<any> {
  return this.http.post<any>(`${API_URL}/reset-password`, { token, password, password_confirmation });
}
```

### 2. **ForgotPassword Component**
Arquivo: `src/app/forgot-password/forgot-password.ts`

Componente responsável por gerenciar o fluxo de recuperação de senha com dois estágios:

**Estágio 1: Solicitar Redefinição**
- Usuário insere seu email
- Sistema valida o email e envia um link para redefinição
- Email é enviado via API

**Estágio 2: Redefinir Senha**
- Usuário acessa o link enviado por email
- Token é validado automaticamente
- Usuário define uma nova senha
- Após sucesso, é redirecionado para login

**Funcionalidades principais:**
- Validação de email em tempo real
- Validação de senhas (mínimo 6 caracteres, confirmação)
- Mensagens de erro e sucesso
- Tratamento de tokens expirados
- Redirecionamento automático após sucesso

### 3. **Template HTML**
Arquivo: `src/app/forgot-password/forgot-password.html`

Template responsivo em dois estágios:
- Formulário de solicitação de recuperação
- Formulário de redefinição de senha
- Alternância entre estágios baseada em validação de token
- Mensagens de feedback (erro/sucesso)
- Botões de navegação (voltar, ir para login)

### 4. **Estilos (SCSS)**
Arquivo: `src/app/forgot-password/forgot-password.scss`

Estilos totalmente consistentes com a tela de login:
- Layout de duas colunas (imagem + formulário)
- Responsividade para tablets e mobile
- Cores e gradientes do tema (tons de verde/azul)
- Animações e transições suaves

---

## Alterações em Arquivos Existentes

### 1. **AppRoutingModule**
Arquivo: `src/app/app-routing-module.ts`

**Adicionado:**
- Import do componente `ForgotPassword`
- Rota: `{ path: 'forgot-password', component: ForgotPassword }`

### 2. **AppModule**
Arquivo: `src/app/app-module.ts`

**Adicionado:**
- Import do componente `ForgotPassword`
- Declaração do componente no array `declarations`

### 3. **Login Template**
Arquivo: `src/app/login/login.html`

**Adicionado:**
- Link "Esqueceu a senha?" abaixo do campo de senha
- Rota para `/forgot-password`

### 4. **Login Styles**
Arquivo: `src/app/login/login.scss`

**Adicionado:**
- Classe `.forgot-password-link` com estilos para o link
- Efeito hover no link

---

## Endpoints da API Necessários

O backend precisa implementar os seguintes endpoints:

### 1. **POST /api/forgot-password**
```json
Request: { "email": "usuario@example.com" }
Response: { "message": "Email de redefinição enviado" }
```

### 2. **POST /api/validate-reset-token**
```json
Request: { "token": "abc123..." }
Response: { "valid": true }
```

### 3. **POST /api/reset-password**
```json
Request: { 
  "token": "abc123...",
  "password": "nova_senha",
  "password_confirmation": "nova_senha"
}
Response: { "message": "Senha redefinida com sucesso" }
```

---

## Como Usar

### Para o Usuário Final:
1. Na tela de login, clique em "Esqueceu a senha?"
2. Digite seu email cadastrado
3. Clique em "Enviar Link de Redefinição"
4. Verifique seu email e clique no link fornecido
5. A tela abrirá automática para redefinição de senha
6. Digite e confirme sua nova senha
7. Clique em "Redefinir Senha"
8. Você será redirecionado para login com a nova senha

### Fluxo via URL:
- Acesse: `/forgot-password?token=SEU_TOKEN` para redefinição direta
- O token é validado automaticamente ao carregar a página

---

## Validações Implementadas

### Validação de Email:
- Campo obrigatório
- Formato válido (xxx@xxx.xxx)
- Verificação no backend se email existe

### Validação de Senha:
- Mínimo de 6 caracteres
- Confirmação de senha obrigatória
- Senhas devem coincidir
- Verificação de força no backend (opcional)

### Validação de Token:
- Verificação automática ao carregar página com token
- Detecção de tokens expirados
- Mensagens de erro específicas

---

## Padrões Mantidos

✅ Mesmo layout visual (duas colunas com imagem + formulário)
✅ Mesma paleta de cores e gradientes
✅ Mesmo sistema de mensagens (erro/sucesso)
✅ Mesma estrutura de validação
✅ Mesmos nomes de classes CSS
✅ Mesma responsividade (tablet/mobile)
✅ Mesma injeção de dependências
✅ Mesmo padrão de imports e módulos
✅ Mesmo padrão TypeScript/Angular

---

## Arquivos Criados:
- ✅ `src/app/forgot-password/forgot-password.ts`
- ✅ `src/app/forgot-password/forgot-password.html`
- ✅ `src/app/forgot-password/forgot-password.scss`

## Arquivos Modificados:
- ✅ `src/app/services/auth.service.ts`
- ✅ `src/app/app-routing-module.ts`
- ✅ `src/app/app-module.ts`
- ✅ `src/app/login/login.html`
- ✅ `src/app/login/login.scss`

---

## Próximos Passos

1. **Implementar endpoints no backend** (forgot-password, validate-reset-token, reset-password)
2. **Configurar envio de emails** no backend (ex: Laravel com Mailer)
3. **Gerar tokens seguros** no backend (JWT ou UUID com expiração)
4. **Testar fluxo completo** de recuperação de senha
5. **Adicionar logs** de tentativas de recuperação
