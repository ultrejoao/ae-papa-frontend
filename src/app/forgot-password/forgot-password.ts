import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../services';

interface ForgotPasswordData {
  email: string;
}

interface ResetPasswordData {
  password: string;
  password_confirmation: string;
}

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.scss']
})
export class ForgotPassword implements OnInit {

  // Solicitar redefinição
  forgotPasswordData: ForgotPasswordData = {
    email: ''
  };

  // Redefinir senha
  resetPasswordData: ResetPasswordData = {
    password: '',
    password_confirmation: ''
  };

  isLoading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  
  
  currentStage: 'request' | 'reset' = 'request';
  resetToken: string = '';
  tokenValidated: boolean = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService
  ) {
    // Se já estiver logado, redirecionar para home
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/']);
    }
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['token']) {
        this.resetToken = params['token'];
        
        this.tokenValidated = true;
        this.currentStage = 'reset';
      }
    });
  }

  /**
   * Solicitar redefinição de senha
   */
  onSubmitRequest(): void {
    if (this.validateRequestForm()) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      this.authService.requestPasswordReset(this.forgotPasswordData.email).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.successMessage = 'Um email de redefinição foi enviado para ' + this.forgotPasswordData.email + '. Verifique sua caixa de entrada.';
          this.forgotPasswordData.email = '';
          
          
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 5000);
        },
        error: (error) => {
          this.isLoading = false;
          
          if (error.status === 404) {
            this.errorMessage = 'Email não encontrado no sistema';
          } else if (error.status === 422) {
            this.errorMessage = 'Email inválido';
          } else {
            this.errorMessage = error.error?.message || 'Erro ao solicitar redefinição. Tente novamente.';
          }
        }
      });
    }
  }

  /**
   * Redefinir senha com token
   */
  onSubmitReset(): void {
    if (this.validateResetForm()) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      this.authService.resetPassword(this.resetToken, this.resetPasswordData.password, this.resetPasswordData.password_confirmation).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.successMessage = 'Senha redefinida com sucesso! Redirecionando para login...';
          this.resetPasswordData.password = '';
          this.resetPasswordData.password_confirmation = '';
          
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 3000);
        },
        error: (error) => {
          this.isLoading = false;
          
          if (error.status === 422) {
            const errors = error.error?.errors || {};
            if (errors.password) {
              this.errorMessage = errors.password[0] || 'Erro ao redefinir senha';
            } else {
              this.errorMessage = 'Dados inválidos. Tente novamente.';
            }
          } else if (error.status === 401) {
            this.errorMessage = 'Token expirado. Solicite uma nova redefinição.';
            this.currentStage = 'request';
          } else {
            this.errorMessage = error.error?.message || 'Erro ao redefinir senha. Tente novamente.';
          }
        }
      });
    }
  }

  /**
   * Validar formulário de solicitação
   */
  private validateRequestForm(): boolean {
    if (!this.forgotPasswordData.email.trim()) {
      this.errorMessage = 'Email é obrigatório';
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.forgotPasswordData.email)) {
      this.errorMessage = 'Email inválido';
      return false;
    }

    return true;
  }

  /**
   * Validar formulário de redefinição
   */
  private validateResetForm(): boolean {
    if (!this.resetPasswordData.password.trim()) {
      this.errorMessage = 'Senha é obrigatória';
      return false;
    }

    if (this.resetPasswordData.password.length < 6) {
      this.errorMessage = 'A senha deve ter pelo menos 6 caracteres';
      return false;
    }

    if (!this.resetPasswordData.password_confirmation.trim()) {
      this.errorMessage = 'Confirmação de senha é obrigatória';
      return false;
    }

    if (this.resetPasswordData.password !== this.resetPasswordData.password_confirmation) {
      this.errorMessage = 'As senhas não coincidem';
      return false;
    }

    return true;
  }

  /**
   * Voltar para solicitar redefinição
   */
  goBackToRequest(): void {
    this.currentStage = 'request';
    this.errorMessage = '';
    this.successMessage = '';
    this.resetPasswordData.password = '';
    this.resetPasswordData.password_confirmation = '';
  }

  /**
   * Voltar para login
   */
  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
