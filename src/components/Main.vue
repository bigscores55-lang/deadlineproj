<script setup>
import TimerIcon from "@/assets/timerIcon.svg";
import { ref, computed, watch } from "vue";
const timeLeft = ref(1500);
const isRunning = ref(false);
let timerInterval = null;

const tasks = ref([
  {
    id: 1,
    text: "Подготовить индивидуальный проект",
    done: false,
  },
  {
    id: 2,
    text: "Отредактировать новостную статью",
    done: false,
  },
]);

const procraDict = {
  потом: [
    "Потом - это кладбище для твоих лучших идей. Лучше сделать сейчас.",
    "Твоё подсознание надеется, что 'потом' ты станешь кем-то другим, но это будешь ты, только ещё более уставший.",
  ],
  завтра: [
    "Завтра - это миф. Есть только усилие и твои невыполняемые обещания самому себе.",
    "Ты перекладываешь груз на 'завтрашнего себя'. Это не лидерство, это саботаж.",
  ],
  сложно: [
    "Тебе не сложно, тебе страшно допустить ошибку. Признай это и выполняй задачи дальше.",
    "Сложность - это всего лишь отсутствие структуры. Разбей это на куски и съешь.",
  ],
  лень: [
    "Лени не существует. Есть отсутствие мотивации или страх неудачи. Чего боишься ты?",
    "Ты называешь это ленью, а я называю это пассивной агрессией по отношению к своему успеху.",
  ],
  устал: [
    "Ты устал не от работы, а от мыслей о ней. Просто начни, и энергия придёт.",
    "Твоё тело сигналит об усталости, чтобы ты не лез туда, где можешь проиграть. Обмани его.",
  ],
};
const newTask = ref("");
const analystext = ref("");

const addTask = () => {
  const nT = newTask.value.trim();
  if (nT && !tasks.value.some((task) => task.text === nT)) {
    if (tasks.value.length > 3) {
      alert("Пока вы не можете добавлять более четырёх элементов.");
    } else {
      tasks.value.push({ id: Date.now(), text: newTask.value, done: false });
    }
    newTask.value = "";
  }
};

const removeTask = (id) => {
  tasks.value = tasks.value.filter((t) => t.id !== id);
};
const formattedTime = computed(() => {
  const m = Math.floor(timeLeft.value / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(timeLeft.value % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
});

const toggleTimer = () => {
  if (isRunning.value) {
    clearInterval(timerInterval);
    isRunning.value = false;
  } else {
    isRunning.value = true;
    timerInterval = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        stopTimer();
        alert("Время вышло. Пора возвращаться.");
      }
    }, 1000);
  }
};

const stopTimer = () => {
  clearInterval(timerInterval);
  isRunning.value = false;
};
watch(formattedTime, (newVal) => {
  document.title = isRunning.value
    ? `${newVal} - ФОКУСИРОВКА`
    : "Дедлайн - средство от прокрастинации";
});

const startAnalysis = () => {
  const sumText = analystext.value.toLowerCase();
  if (sumText.trim()) {
    let finalResponse = "";
    for (let key in procraDict) {
      if (sumText.includes(key)) {
        const answers = procraDict[key];
        finalResponse = answers[Math.floor(Math.random() * answers.length)];
        break;
      }
    }
    if (!finalResponse || sumText.length > 100)
      finalResponse = "Попробуй объяснить проще.";

    alert(finalResponse);
  }
};
</script>

<template>
  <div class="page-wrapper">
    <div class="header">
      <h2>«Дедлайн»</h2>
      <span>минималистичное средство от прокрастинации</span>
    </div>

    <div class="fake-win">
      <h2
        class="win-title"
        style="
          margin-right: auto;
          font-size: 0.6rem;
          border-bottom: 2px solid grey;
          border-right: 2px solid grey;
          padding: 0.15rem;
          opacity: 0.3;
        "
      >
        менеджер воли
      </h2>
      <div class="cards">
        <div class="timer">
          <TimerIcon class="timer-icon" />
          <h2 class="timer-title">Таймер отдыха</h2>
          <div class="timer-time">
            <span class="timer-digits">{{ formattedTime.split(":")[0] }}</span>
            <span class="time-separator">:</span>
            <span class="timer-digits">{{ formattedTime.split(":")[1] }}</span>
          </div>
          <div class="timer-controls">
            <button
              @click="toggleTimer"
              :class="isRunning ? 'btn-main-started' : 'btn-main-stopped'"
            >
              {{ isRunning ? "Остановить" : "Запустить" }}
            </button>
          </div>
        </div>
        <div class="task-list">
          <h2 class="timer-title">Список задач</h2>
          <p v-if="tasks.length === 0">Здесь ещё нет задач...</p>
          <div class="list">
            <div
              v-for="task in tasks"
              :key="task.id"
              class="list-item"
              :class="{ 'is-done': task.done }"
            >
              <input
                type="checkbox"
                v-model="task.done"
                class="task-checkbox"
              />
              <span class="task-text">{{ task.text }}</span>
              <button @click="removeTask(task.id)" class="btn-delete">x</button>
            </div>
          </div>
          <div class="input-master">
            <input
              type="text"
              placeholder="Новая задача..."
              class="task-creator"
              v-model="newTask"
            />
            <button @click="addTask()">+</button>
          </div>
        </div>
      </div>
      <div class="psychoanalyst-module">
        <input
          type="text"
          placeholder="Сформулируй симптом..."
          v-model="analystext"
          class="analystext"
        />
        <button @click="startAnalysis" class="btn-analysis">↵</button>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "MainComponent",
};
</script>

<style scoped>
.page-wrapper {
  position: relative;
  color: #fff;
  display: flex;
  align-items: center;
  width: 100vw;
  min-height: 100vh;
  flex-direction: column;
  background: #1a1953;
}
.header {
  display: flex;
  margin-left: 0.8rem;
  justify-content: center;
  align-items: center;
  gap: 2rem;
}
.psychoanalyst-module {
  opacity: 0.7;
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 5vh;
}

.analystext {
  width: 100%;
  height: 100%;
}
.fake-win {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 97%;
  min-height: 80vh;
  background: #080616;
  border-radius: 15px;
  padding-right: 1rem;
  padding-left: 1rem;
  padding-top: 1rem;
  padding-bottom: 0;
  margin-bottom: 0;
  gap: 0.6rem;
  position: relative;
  overflow: hidden;
}

.list {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0.5rem;
  padding: 0.2rem;
}

.input-master {
  width: 105%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  bottom: 0;
}

.input-master button {
  position: absolute;
  right: 0.3rem;
}
.list-item {
  display: flex;
  align-items: center;
}

.win-title,
.timer-digits,
.timer-title {
  font-family: "JetBrains Mono", monospace;
  text-transform: uppercase;
  font-size: 1.2rem;
  font-weight: 700;
  user-select: none;
}
.task-text {
  flex-grow: 1;
  font-size: 0.8rem;
}
.cards {
  display: flex;
  gap: 0.8rem;
  align-items: center;
}
.timer-title {
  text-align: center;
}

span {
  font-family: "Didact Gothic", sans-serif;
  font-weight: 600;
}
.task-list {
  position: relative;
  overflow: hidden;
}
@media only screen and (max-width: 767px) {
  .task-list {
    border: 2px solid #0db8a9;
    border-radius: 7px;
    padding: 0.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 35vh;
    width: 50%;
  }
  .timer {
    border: 2px solid #0db8a9;
    border-radius: 7px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 35vh;
    width: 50%;
  }
}

@media only screen and (min-width: 767px) {
  .task-list {
    border: 2px solid #0db8a9;
    border-radius: 7px;
    padding: 0.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 40vh;
    width: 50%;
  }
  .timer {
    border: 2px solid #0db8a9;
    border-radius: 7px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 40vh;
    width: 50%;
  }
}
.timer-time {
  display: flex;
  align-items: center;
}

.timer-digits {
  font-variant-numeric: tabular-nums;
  line-height: 1;
  letter-spacing: -0.02em;
  user-select: none;
  color: #27cf97;
  font-size: 3rem;
}

.timer-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.btn-main-stopped {
  margin-top: 0.2rem;
  background: #5478ff;
  border-radius: 4px;
  padding: 0.3rem;
  width: 98%;
  border: none;
  font-weight: 600;
  text-transform: uppercase;
  height: 2rem;
}

.btn-analysis {
  position: absolute;
  right: 0;
  font-size: 1.6rem;
  border: transparent;
  bottom: 0rem;
}
.btn-main-started {
  margin-top: 0.2rem;
  background: #b31313;
  border-radius: 4px;
  padding: 0.3rem;
  width: 98%;
  border: none;
  color: #27cf97;
  font-weight: 600;
  text-transform: uppercase;
  height: 2rem;
}

.task-creator {
  font-size: 0.6rem;
  width: 95%;
  height: 3vh;
  background: transparent;
  border: 0.1rem solid #27cf97;
  border-radius: 0.2rem;
  padding: 0.2rem;
  color: #27cf97;
}

.btn-delete {
  background: #b31313;
  border-radius: 4px;
  border: none;
  color: #27cf97;
  font-weight: 600;
  min-width: 1.2rem;
  height: 1.5rem;
  flex-shrink: 0;
  margin-left: auto;
}
</style>
