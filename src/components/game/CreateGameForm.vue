<template>
  <section class="create-game-card card">
    <div class="card-body p-4 p-md-5">
      <p class="form-eyebrow text-uppercase small fw-semibold mb-2">Terningespil</p>
      <h2 class="h3 mb-2">Opret nyt spil</h2>
      <p class="form-description mb-4">Vælg, hvornår spillet skal afsluttes.</p>

      <form @submit.prevent="submit">
        <p v-if="error" class="form-error mb-3" role="alert">{{ error }}</p>
        <div class="mb-3">
          <label class="form-label" for="end-condition">Spillet slutter efter</label>
          <select id="end-condition" v-model="endCondition" class="form-select">
            <option value="target-score">En spiller når en målscore</option>
            <option value="round-limit">Et antal runder</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label" for="dice-count">Antal terninger</label>
          <select id="dice-count" v-model.number="diceCount" class="form-select">
            <option v-for="count in 6" :key="count" :value="count">{{ count }}</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label" for="dice-sides">Terningtype</label>
          <select id="dice-sides" v-model.number="sides" class="form-select">
            <option v-for="option in DICE_SIDE_OPTIONS" :key="option" :value="option">
              {{ diceTypeLabel(option) }} ({{ option }} sider)
            </option>
          </select>
        </div>
        <div class="mb-4">
          <label class="form-label" for="end-condition-value">
            {{ endCondition === 'target-score' ? 'Målscore' : 'Antal runder' }}
          </label>
          <input
            id="end-condition-value"
            v-model.number="limit"
            class="form-control"
            type="number"
            min="1"
            step="1"
            required
          >
        </div>
        <div class="d-grid">
          <button class="btn create-submit" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Opretter spil...' : 'Opret spil' }}
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import { DEFAULT_DICE_SIDES, DICE_SIDE_OPTIONS, diceTypeLabel } from '../../game/rolls.js';

defineProps({
  isSubmitting: { type: Boolean, default: false },
  error: { type: String, default: '' },
});

const emit = defineEmits(['submit']);
const endCondition = ref('target-score');
const diceCount = ref(1);
const sides = ref(DEFAULT_DICE_SIDES);
const targetScore = ref(50);
const roundLimit = ref(10);
const limit = computed({
  get: () => endCondition.value === 'target-score' ? targetScore.value : roundLimit.value,
  set: (value) => {
    if (endCondition.value === 'target-score') {
      targetScore.value = value;
    } else {
      roundLimit.value = value;
    }
  },
});

function submit() {
  emit('submit', {
    endCondition: endCondition.value,
    limit: limit.value,
    diceCount: diceCount.value,
    sides: sides.value,
  });
}
</script>

<style scoped>
.create-game-card {
  overflow: hidden;
  border: 1px solid rgba(132, 174, 139, 0.16);
  border-radius: 1.25rem;
  background: linear-gradient(155deg, #1d271f, #171f19);
  box-shadow: 0 1rem 2.5rem rgba(0, 0, 0, 0.24);
  color: #f4f2fb;
}

.form-eyebrow {
  color: #a8c8ad;
  letter-spacing: 0.12em;
}

.form-description {
  color: #aaa7bb;
}

.form-label {
  color: #dce9de;
}

.form-select,
.form-control {
  border-color: rgba(132, 174, 139, 0.3);
  background-color: #202b23;
  color: #f0f4ef;
}

.form-select:focus,
.form-control:focus {
  border-color: #a8c8ad;
  box-shadow: 0 0 0 0.2rem rgba(132, 174, 139, 0.18);
}

.form-error {
  color: #ff8793;
}

.create-submit {
  padding: 0.75rem 1rem;
  border: 1px solid #6f9c78;
  border-radius: 0.75rem;
  background: linear-gradient(110deg, #34734d, #285b3e);
  box-shadow: 0 0.5rem 1.25rem rgba(38, 91, 56, 0.24);
  color: #fff;
  font-weight: 600;
  transition: transform 160ms ease, box-shadow 160ms ease;
}

.create-submit:hover:not(:disabled),
.create-submit:focus-visible {
  border-color: #a8c8ad;
  background: linear-gradient(110deg, #40845a, #306b47);
  box-shadow: 0 0.75rem 1.5rem rgba(38, 91, 56, 0.32);
  color: #fff;
  transform: translateY(-2px);
}

.create-submit:disabled {
  border-color: #536b58;
  background: #34463a;
  color: #bac8bc;
  opacity: 0.8;
}
</style>
