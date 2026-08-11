/**
 * OnitSoft 개발 소개 사이트 - 인터랙티브 스크립트
 * 
 * 주요 기능:
 * 1. 다크/라이트 모드 테마 토글 및 로컬 스토리지 상태 저장
 * 2. 스크롤 위치 감지를 통한 네비게이션 헤더 슬림화
 * 3. 모바일 반응형 사이드 햄버거 메뉴 제어
 * 4. IntersectionObserver를 이용한 스크롤 트리거 애니메이션
 * 5. 문의하기 폼 실시간 유효성 검사 및 가상 보안 암호화 전송 시뮬레이션
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. 테마(다크/라이트 모드) 전환 제어
       ========================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyEl = document.body;
    
    // 로컬 스토리지에 저장된 이전 테마 불러오기 (기본값은 'dark-theme')
    const savedTheme = localStorage.getItem('theme') || 'dark-theme';
    bodyEl.className = savedTheme;
    
    themeToggleBtn.addEventListener('click', () => {
        if (bodyEl.classList.contains('dark-theme')) {
            bodyEl.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light-theme');
        } else {
            bodyEl.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        }
    });

    /* ==========================================
       2. 네비게이션 헤더 스크롤 제어
       ========================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        // 스크롤 높이가 50px 이상인 경우 헤더를 작게 만들고 그림자 추가
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       3. 모바일 햄버거 메뉴 토글
       ========================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // 모바일 햄버거 버튼 클릭 시 메뉴 토글
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // 아이콘을 햄버거(bars)와 닫기(times)로 교체
        const icon = mobileMenuBtn.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
    
    // 모바일 메뉴 내 링크 클릭 시 메뉴 닫힘 처리
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.replace('fa-times', 'fa-bars');
        });
    });

    /* ==========================================
       4. 스크롤 애니메이션 (Scroll Reveal)
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    // 브라우저가 IntersectionObserver를 지원하는지 확인 후 최적화 실행
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // 요소가 15% 이상 뷰포트에 노출되었을 때 활성화 클래스 추가
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    // 한 번 활성화된 요소는 감시 대상에서 해제하여 성능 절약
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });
        
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // 하위 호환성 지원: 구형 브라우저는 즉시 화면에 노출 처리
        revealElements.forEach(el => el.classList.add('reveal-active'));
    }

    /* ==========================================
       5. 개인정보 보안 및 데이터 암호화 로직 (보안 최우선 과제)
       ========================================== */
    /**
     * 간단한 클라이언트 사이드 XOR 대칭키 암호화 함수 (교육용 구현)
     * 실제 서비스에서는 HTTPS 기본 사용에 더해 민감 정보 전송 시 AES-GCM 등 Web Crypto API를 권장합니다.
     * @param {string} text - 암호화할 원본 텍스트
     * @param {string} key - 암호화 키
     * @returns {string} - Base64로 인코딩된 암호화 텍스트
     */
    function encryptData(text, key) {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            // 원본 문자의 유니코드 값과 키 문자의 유니코드 값을 XOR 연산합니다.
            const textChar = text.charCodeAt(i);
            const keyChar = key.charCodeAt(i % key.length);
            result += String.fromCharCode(textChar ^ keyChar);
        }
        // 이진 데이터를 이메일 등으로 안전하게 표현하기 위해 Base64 문자열로 최종 인코딩합니다.
        return btoa(unescape(encodeURIComponent(result)));
    }

    /* ==========================================
       6. 문의하기 폼 검증 및 전송 시뮬레이션
       ========================================== */
    const contactForm = document.getElementById('project-contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const successOverlay = document.getElementById('success-overlay');
    const closeSuccessBtn = document.getElementById('close-success-btn');
    
    // 입력 필드 요소들
    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    const messageInput = document.getElementById('project-message');
    
    // 이메일 유효성 정규식
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // 폼 제출 이벤트 리스너
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // 기본 폼 새로고침 방지
        
        let isValid = true;
        
        // 1. 이름 검증
        if (nameInput.value.trim() === '') {
            nameInput.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            nameInput.parentElement.classList.remove('invalid');
        }
        
        // 2. 이메일 검증
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            emailInput.parentElement.classList.remove('invalid');
        }
        
        // 3. 문의 내용 검증
        if (messageInput.value.trim() === '') {
            messageInput.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            messageInput.parentElement.classList.remove('invalid');
        }
        
        // 검증이 실패한 경우 즉시 중단
        if (!isValid) return;
        
        // 4. 보안 암호화 가상 처리
        const secretKey = 'OnitSoft_Security_Token'; // 대칭 키 정의
        
        console.group('%c[OnitSoft 보안 데이터 암호화 프로세스]', 'color: #3b82f6; font-weight: bold; font-size: 14px;');
        console.log('1. 원본 데이터 수집 완료:', {
            name: nameInput.value,
            email: emailInput.value,
            message: messageInput.value
        });
        
        // 각 민감한 필드 암호화 실행
        const encryptedName = encryptData(nameInput.value, secretKey);
        const encryptedEmail = encryptData(emailInput.value, secretKey);
        const encryptedMessage = encryptData(messageInput.value, secretKey);
        
        console.log('2. 암호화 알고리즘 적용 완료 (XOR + Base64)');
        console.log('3. 전송용 암호화 데이터 객체:', {
            name: encryptedName,
            email: encryptedEmail,
            message: encryptedMessage
        });
        console.groupEnd();
        
        // 5. 전송 애니메이션 시작
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // 2초 간 로딩 및 전송 시뮬레이션
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // 전송 완료 성공 화면 노출
            successOverlay.classList.add('active');
            
            // 입력 필드 초기화
            contactForm.reset();
        }, 2000);
    });
    
    // 성공 안내 닫기 버튼
    closeSuccessBtn.addEventListener('click', () => {
        successOverlay.classList.remove('active');
    });
});
