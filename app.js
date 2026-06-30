// Mapeamento dos horários do SIGAA/UFG conforme o guia.jpeg
const TIMETABLE = {
  'M': { // Matutino
    1: { label: '1º Horário', range: '07:10 - 08:00' },
    2: { label: '2º Horário', range: '08:00 - 08:50' },
    3: { label: '3º Horário', range: '08:50 - 09:40' },
    4: { label: '4º Horário', range: '10:00 - 10:50' },
    5: { label: '5º Horário', range: '10:50 - 11:40' },
    6: { label: '6º Horário', range: '11:40 - 12:30' }
  },
  'T': { // Vespertino
    1: { label: '1º Horário', range: '13:10 - 14:00' },
    2: { label: '2º Horário', range: '14:00 - 14:50' },
    3: { label: '3º Horário', range: '14:50 - 15:40' },
    4: { label: '4º Horário', range: '16:00 - 16:50' },
    5: { label: '5º Horário', range: '16:50 - 17:40' },
    6: { label: '6º Horário', range: '17:40 - 18:30' }
  },
  'N': { // Noturno
    1: { label: '1º Horário', range: '18:05 - 18:50' },
    2: { label: '2º Horário', range: '18:50 - 19:35' },
    3: { label: '3º Horário', range: '19:35 - 20:20' },
    4: { label: '4º Horário', range: '20:30 - 21:15' },
    5: { label: '5º Horário', range: '21:15 - 22:00' }
  }
};

const DAY_NAMES = {
  2: 'Segunda-feira',
  3: 'Terça-feira',
  4: 'Quarta-feira',
  5: 'Quinta-feira',
  6: 'Sexta-feira',
  7: 'Sábado'
};

const SHIFT_NAMES = {
  'M': 'Matutino',
  'T': 'Vespertino',
  'N': 'Noturno'
};

// Lógica de Parse da String do SIGAA
function parseSigaaString(input) {
  const cleanInput = input.trim().toUpperCase();
  if (!cleanInput) {
    return { success: false, error: 'Por favor, insira um código de horário.' };
  }

  // Permite separar múltiplos blocos por espaço (ex: 2M45 6M23)
  const parts = cleanInput.split(/\s+/);
  const parsedEntries = [];

  for (const part of parts) {
    // Regex: dígitos de 2 a 7 (dias), letra M/T/N (turno), dígitos de 1 a 6 (horários)
    const match = part.match(/^([2-7]+)([MTN])([1-6]+)$/);
    
    if (!match) {
      return { 
        success: false, 
        error: `Código "${part}" inválido. Formato esperado: [dias][turno][horários]. Ex: 24M45.` 
      };
    }

    const daysStr = match[1];
    const shift = match[2];
    const hoursStr = match[3];

    // Validação especial do Noturno (máximo de 5 horários)
    if (shift === 'N' && hoursStr.includes('6')) {
      return { 
        success: false, 
        error: `Código "${part}" inválido. O turno Noturno (N) tem no máximo 5 horários (1 a 5).` 
      };
    }

    const days = Array.from(daysStr).map(Number);
    const hours = Array.from(hoursStr).map(Number);

    parsedEntries.push({ days, shift, hours, raw: part });
  }

  return { success: true, entries: parsedEntries };
}

// Formata o resultado em texto explicativo estruturado
function formatExplanation(entries) {
  let html = '';
  
  entries.forEach(entry => {
    const daysText = entry.days.map(d => DAY_NAMES[d]).join(' e ');
    const shiftText = SHIFT_NAMES[entry.shift];
    
    html += `<p><strong>Código (${entry.raw}):</strong> Aulas na <strong>${daysText}</strong> no turno <strong>${shiftText}</strong> nos horários:<br>`;
    
    const hoursDetails = entry.hours.map(h => {
      const time = TIMETABLE[entry.shift][h];
      return `- <strong>${time.label}</strong> (${time.range})`;
    }).join('<br>');
    
    html += `${hoursDetails}</p><br>`;
  });
  
  return html;
}

// Atualiza o Calendário Visual na Tela
function updateCalendar(entries) {
  // Limpa realces anteriores
  document.querySelectorAll('.calendar-table td').forEach(td => {
    td.classList.remove('cell-active');
  });

  // Realça novas células ativas
  entries.forEach(entry => {
    entry.days.forEach(day => {
      entry.hours.forEach(hour => {
        const query = `td[data-day="${day}"][data-shift="${entry.shift}"][data-period="${hour}"]`;
        const cell = document.querySelector(query);
        if (cell) {
          cell.classList.add('cell-active');
        }
      });
    });
  });
}

// Controller Principal de Ações da Interface
function handleTranslate() {
  const inputEl = document.getElementById('sigaa-input');
  const resultSection = document.getElementById('result-section');
  const errorEl = document.getElementById('error-message');
  const textResultEl = document.getElementById('text-explanation');

  const result = parseSigaaString(inputEl.value);

  // Limpa estados anteriores
  errorEl.classList.remove('show');
  resultSection.classList.remove('show');

  if (!result.success) {
    errorEl.textContent = result.error;
    errorEl.classList.add('show');
    return;
  }

  // Gera explicações e atualiza o calendário
  textResultEl.innerHTML = formatExplanation(result.entries);
  updateCalendar(result.entries);
  
  // Mostra a seção de resultados
  resultSection.classList.add('show');
}

// Toggle do Painel Informativo de Ajuda
function toggleHelp() {
  const panel = document.getElementById('help-panel');
  panel.classList.toggle('show');
}

// Atalho para preencher e traduzir exemplos rápidos
function loadExample(exampleValue) {
  const inputEl = document.getElementById('sigaa-input');
  inputEl.value = exampleValue;
  handleTranslate();
}

// Adiciona evento de teclado 'Enter' no campo de input
document.addEventListener('DOMContentLoaded', () => {
  const inputEl = document.getElementById('sigaa-input');
  if (inputEl) {
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleTranslate();
      }
    });
  }
});
