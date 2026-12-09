<template>
  <main class="lobby-page container-fluid min-vh-100 d-flex align-items-center justify-content-center px-3 py-5">
    <div class="row justify-content-center w-100">
      <section class="col-12 col-md-8 col-lg-6 lobby-content text-center">
        <span class="lobby-mark d-inline-flex align-items-center justify-content-center rounded-4 mb-4" aria-hidden="true">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
            <rect x="3.8" y="3.8" width="16.4" height="16.4" rx="1.4" fill="currentColor"/>
            <circle cx="8" cy="8" r="1.25" fill="#285b3e"/>
            <circle cx="16" cy="8" r="1.25" fill="#285b3e"/>
            <circle cx="12" cy="12" r="1.25" fill="#285b3e"/>
            <circle cx="8" cy="16" r="1.25" fill="#285b3e"/>
            <circle cx="16" cy="16" r="1.25" fill="#285b3e"/>
          </svg>
        </span>
        <p class="lobby-eyebrow text-uppercase small fw-semibold mb-2">Terningespil</p>
        <h1 class="display-5 fw-bold mb-3">Velkommen til RollPlay</h1>
        <p class="lobby-description lead mb-4">Opret et nyt spil, og inviter dine medspillere.</p>
        <RouterLink class="btn lobby-cta btn-lg d-inline-flex align-items-center gap-2" to="/games/new">
          Opret nyt spil
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M 2 8 H 13 M 9 4 L 13 8 L 9 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </RouterLink>
        <p class="lobby-register mt-4 mb-0">
          Ny spiller?
          <RouterLink id="lobby-register-link" class="lobby-register-link" to="/register">Opret en profil</RouterLink>
        </p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.lobby-page {
  background:
    radial-gradient(ellipse at 12% 0, rgba(255, 193, 7, 0.1), transparent 28rem),
    radial-gradient(ellipse at 88% 8%, rgba(71, 126, 84, 0.18), transparent 32rem),
    radial-gradient(ellipse at 50% 85%, rgba(13, 202, 240, 0.08), transparent 35rem),
    #101713;
  color: #f0f4ef;
}

.lobby-content {
  padding: 3rem 2rem;
  border: 1px solid rgba(132, 174, 139, 0.16);
  border-radius: 1.5rem;
  background: linear-gradient(145deg, rgba(29, 39, 31, 0.92), rgba(22, 30, 24, 0.9));
  box-shadow: 0 1.25rem 3rem rgba(0, 0, 0, 0.24);
}

.lobby-mark {
  width: 5rem;
  height: 5rem;
  background: linear-gradient(145deg, #4f8d63, #326347);
  box-shadow: 0 0.8rem 1.8rem rgba(48, 101, 63, 0.32);
  color: #fff;
  transform: rotate(-5deg);
}

.lobby-mark svg {
  transform: rotate(5deg);
}

.lobby-eyebrow {
  color: #a8c8ad;
  letter-spacing: 0.14em;
}

.lobby-description {
  color: #a6b1a7;
}

.lobby-cta {
  border: 1px solid #6f9c78;
  border-radius: 0.85rem;
  background: linear-gradient(110deg, #34734d, #285b3e);
  box-shadow: 0 0.65rem 1.5rem rgba(38, 91, 56, 0.28);
  color: #fff;
  font-weight: 600;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.lobby-cta:hover,
.lobby-cta:focus-visible {
  border-color: #a8c8ad;
  background: linear-gradient(110deg, #40845a, #306b47);
  box-shadow: 0 0.9rem 1.8rem rgba(38, 91, 56, 0.36);
  color: #fff;
  transform: translateY(-2px);
}

.lobby-register {
  color: #a6b1a7;
}

.lobby-register-link {
  color: #a8c8ad;
  font-weight: 600;
}

.lobby-register-link:hover,
.lobby-register-link:focus-visible {
  color: #dce9de;
}

@media (max-width: 575.98px) {
  .lobby-content {
    padding: 2.5rem 1.25rem;
  }
}
</style>
