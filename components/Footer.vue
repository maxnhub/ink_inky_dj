<template>
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h3 class="footer-heading">DJ Ink Inky</h3>
            <p class="footer-text">Создаю незабываемые музыкальные впечатления</p>
          </div>
          <div class="footer-section">
            <h4 class="footer-subheading">Контакты</h4>
            <p class="footer-text">email: maxnikulnikov@gmail.com</p>
            <p class="footer-text">inst: ink_inky.dj</p>
            <p class="footer-text">tg: t.me/maxnikulnikov</p>
          </div>
          <div class="footer-section">
            <h4 class="footer-subheading">Соцсети</h4>
            <div class="social-links">
              <a href="https://instagram.com/in_inky.dj" class="social-link">Instagram</a>
              <a href="https://t.me/ink_inky_music" class="social-link">Telegram Channel</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Ink Inky. Все права защищены.</p>
        </div>
      </div>
    </footer>
  </template>
  
  <script>
  export default {
    name: 'AppFooter'
  }
  </script>
  
  <style scoped>
  .footer {
    background: rgba(10, 10, 31, 0.9);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    margin-top: 4rem;
    padding: 3rem 0 1rem;
  }
  
  .footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
  }
  
  .footer-heading {
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--electric-blue), var(--neon-pink));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 1rem;
  }
  
  .footer-subheading {
    font-size: 1.1rem;
    color: var(--electric-blue);
    margin-bottom: 1rem;
  }
  
  .footer-text {
    color: var(--cosmic-silver);
    margin-bottom: 0.5rem;
  }
  
  .social-links {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .social-link {
    color: var(--cosmic-silver);
    text-decoration: none;
    transition: color 0.3s ease;
  }
  
  .social-link:hover {
    color: var(--electric-blue);
  }
  
  .footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 1rem;
    text-align: center;
    color: var(--cosmic-silver);
  }
  </style>