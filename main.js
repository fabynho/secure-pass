class PasswordGenerator {
    constructor() {
        this.form = document.getElementById('passwordForm')
                this.lengthSlider = document.getElementById('length')
                this.lengthDisplay = document.getElementById('lengthDisplay')
                this.passwordDisplay = document.getElementById('passwordDisplay')
                this.strengthIndicator = document.getElementById('strengthIndicator')
                this.strengthFill = document.getElementById('strengthFill')
                this.strengthText = document.getElementById('strengthText')
                this.generateBtn = document.getElementById('generateBtn')
                this.copyBtn = document.getElementById('copyBtn')
                this.checkboxes = document.querySelectorAll('.checkbox-wrapper')
                this.showPassword = false
                this.toggleBtn = document.getElementById('togglePassword')
                this.toast = document.getElementById('toast')
                this.toastClose = document.getElementById('toastClose')

                this.currentPassword = ''
                this.options = {}

                this.init()

    }

    init() {
        this.bindEvents()
        this.updateSliderBackground()
    }

    bindEvents() {
        this.lengthSlider.addEventListener('input', (e) => {
            this.lengthDisplay.textContent = e.target.value
            this.updateSliderBackground()
            this.calculateStrength()
        })


        this.checkboxes.forEach(wrapper => {
            wrapper.addEventListener('click', () => {
                this.toggleOption(wrapper);
            })
        })
        
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generatePassword();
        })

        const eyeOpenSVG = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>`;

        const eyeClosedSVG = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
              <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>`;    

        this.toggleBtn.addEventListener('click', () => {
            this.showPassword = !this.showPassword
            this.displayPassword(this.currentPassword)

            this.toggleBtn.innerHTML = this.showPassword ? eyeClosedSVG : eyeOpenSVG

           
        })

        

        this.copyBtn.addEventListener('click', () => {
            this.copyPassword();
        })

        this.toastClose.addEventListener('click', () => {
            this.hideToast()
        })

    
    }

    hideToast() {
        this.toast.classList.remove('show');
        
    }

    updateSliderBackground() {
        const value = this.lengthSlider.value;
        const min = this.lengthSlider.min;
        const max = this.lengthSlider.max;
        const percentage = ((value - min) / (max - min)) * 100;
        
        this.lengthSlider.style.background = 
            `linear-gradient(to right, #667eea 0%, #764ba2 ${percentage}%, rgba(255,255,255,0.1) ${percentage}%, rgba(255,255,255,0.1) 100%)`;
    }

    calculateStrength() {
        let score = 0;
        const length = this.lengthSlider.value;
        
        if (length >= 8) score += 25;
        if (length >= 12) score += 25;
        if (length >= 16) score += 25;

        if (this.options.uppercase) score += 5;
        if (this.options.lowercase) score += 5;
        if (this.options.numbers) score += 5;
        if (this.options.symbols) score += 10;

        if (/(.)\1{2,}/.test(this.currentPassword)) score -= 10;
        
        let strengthClass, strengthLabel;
        
        if (score < 30) {
            strengthClass = 'strength-weak';
            strengthLabel = 'Fraca';
            } else if (score < 60) {
            strengthClass = 'strength-medium';
            strengthLabel = 'Média';
            } else if (score < 90) {
            strengthClass = 'strength-strong';
            strengthLabel = 'Forte';
        } else {
            strengthClass = 'strength-very-strong';
            strengthLabel = 'Muito Forte';
        }
        
        this.strengthFill.className = `strength-fill ${strengthClass}`;
        this.strengthFill.style.width = `${Math.min(score, 100)}%`;
        this.strengthText.textContent = `Segurança: ${strengthLabel}`;

        this.strengthIndicator.classList.add('show');
    }
    
    toggleOption(wrapper) {
        const option = wrapper.dataset.option;
        const checkbox = wrapper.querySelector('.checkbox');
        
        if (wrapper.classList.contains('checked')) {
            wrapper.classList.remove('checked');
            checkbox.classList.remove('checked');
            this.options[option] = false;
        } else {
            wrapper.classList.add('checked');
            checkbox.classList.add('checked');
            this.options[option] = true;
        }
        
       
        const anySelected = Object.values(this.options).some(Boolean);
        if (!anySelected) {
            wrapper.classList.add('checked');
            checkbox.classList.add('checked');
            this.options[option] = true;
        }
        
        wrapper.classList.add('pulse');
        setTimeout(() => wrapper.classList.remove('pulse'), 600);
    }

    generatePassword() {
        const length = parseInt(this.lengthSlider.value);
        let charset = '';
        
        if (this.options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (this.options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
        if (this.options.numbers) charset += '0123456789';
        if (this.options.symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        if (!charset) return;
        
        this.showPassword = false;
        
        this.generateBtn.classList.add('loading');
        this.generateBtn.innerHTML = '<span>⏳</span> Gerando...';
        
        setTimeout(() => {
            let password = '';
            
            
            let requiredChars = '';
            if (this.options.uppercase) requiredChars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
            if (this.options.lowercase) requiredChars += 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)];
            if (this.options.numbers) requiredChars += '0123456789'[Math.floor(Math.random() * 10)];
            if (this.options.symbols) requiredChars += '!@#$%^&*()_+-=[]{}|;:,.<>?'[Math.floor(Math.random() * 32)];
            
           
            for (let i = requiredChars.length; i < length; i++) {
                password += charset.charAt(Math.floor(Math.random() * charset.length));
            }
            
           
            password = (requiredChars + password).split('').sort(() => 0.5 - Math.random()).join('');
            
            this.currentPassword = password;
            this.displayPassword(password);
            this.calculateStrength(password);
            
            

            this.generateBtn.classList.remove('loading');
            this.generateBtn.innerHTML = '<span>🎲</span> Gerar Senha';
            
            
            
            this.copyBtn.disabled = false;
            
        }, 500);
    }
    
    displayPassword(password) {
        if (this.showPassword) {
            this.passwordDisplay.textContent = password
        } else {
            this.passwordDisplay.textContent = '•'.repeat(password.length)
        }
        this.passwordDisplay.classList.remove('empty');
        this.passwordDisplay.classList.add('fade-in');

        this.toggleBtn.style.display = 'inline-block'
        
        setTimeout(() => {
            this.passwordDisplay.classList.remove('fade-in');
        }, 300);
    }
    
    
    async copyPassword() {
        if (!this.currentPassword) return;
        
        try {
            await navigator.clipboard.writeText(this.currentPassword);
            
            const originalContent = this.copyBtn.innerHTML;
            this.copyBtn.classList.add('copied');
            this.copyBtn.innerHTML = '<span>✅</span>';
            this.toast.classList.add('show');
            
            
            setTimeout(() => {
                this.copyBtn.classList.remove('copied');
                this.copyBtn.innerHTML = originalContent;
                this.hideToast()

                
            }, 2000);

            
            
        } catch (err) {
            // Fallback para navegadores mais antigos
            const textArea = document.createElement('textarea');
            textArea.value = this.currentPassword;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            alert('Senha copiada para a área de transferência!');
        }
    }


    
}
document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
})