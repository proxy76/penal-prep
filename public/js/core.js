/* Registru global de date. Fișierele din data/ apelează funcțiile de mai jos. */
window.PP = {
  chapters: [],
  questions: [],
  theory: [],
  spete: [],
  exams: [],
  addChapters(list) { this.chapters.push(...list); },
  addQuestions(list) { this.questions.push(...list); },
  addTheory(list) { this.theory.push(...list); },
  addSpete(list) { this.spete.push(...list); },
  addExams(list) { this.exams.push(...list); },
};
