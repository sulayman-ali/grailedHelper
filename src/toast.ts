type ToastType = 'success' | 'error';

function showToast(message: string, duration: number = 3000, type: ToastType = 'success'): void {
    // Create toast element
    const toast = document.createElement('div');
    const baseStyles = `
        position: fixed;
        bottom: -100px;
        left: 8%;
        transform: translateX(-50%);
        backdrop-fiter: blur(8px);
        padding: 16px; 
        border-radius: 8px;
        box-shadow: 0 2px 24px rgba(0, 0, 0, 0.08);
        z-index: 9999;
        opacity: 0;
        transition: all 0.3s ease-out;
        max-width: 80%;
        width: max-content;
    `;
    
    const typeStyles = type === 'success' 
        ? `
            background-color: rgba(74, 222, 128, 0.2);
            border: 1px solid rgba(74, 222, 128, 0.3);
            color:rgb(152, 164, 157);
        ` 
        : `
            background-color: rgba(248, 113, 113, 0.2);
            border: 1px solid rgba(248, 113, 113, 0.3);
            color:rgb(168, 143, 143);
        `;
    
    toast.style.cssText = baseStyles + typeStyles;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.bottom = '20px';
    }, 10);

    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.bottom = '-100px';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, duration);
}

export { showToast };