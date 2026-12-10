<template>
  <section class="rollplay-card card">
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
          <button class="btn rollplay-button create-submit" type="submit" :disabled="isSubmitting">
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

