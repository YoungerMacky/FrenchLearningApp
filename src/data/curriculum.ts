export type Card = {
  id: string
  french: string
  english: string
  hint?: string
  lessonId: string
}

export type Lesson = {
  id: string
  title: string
  description: string
  order: number
}

export const lessons: Lesson[] = [
  { id: 'basics', title: 'Greetings & Basics', description: 'Essential phrases to start', order: 1 },
  { id: 'numbers', title: 'Numbers & Time', description: 'Count and tell time', order: 2 },
  { id: 'questions', title: 'Common Questions', description: 'Ask and understand questions', order: 3 },
  { id: 'daily', title: 'Daily Life', description: 'Food, places, and routines', order: 4 },
  { id: 'verbs', title: 'Key Verbs', description: 'Essential verb phrases', order: 5 },
  { id: 'travel', title: 'Travel & Directions', description: 'Getting around', order: 6 },
]

export const cards: Card[] = [
  // Basics
  { id: 'b1', french: 'Bonjour', english: 'Hello / Good day', lessonId: 'basics' },
  { id: 'b2', french: 'Au revoir', english: 'Goodbye', lessonId: 'basics' },
  { id: 'b3', french: 'Merci', english: 'Thank you', lessonId: 'basics' },
  { id: 'b4', french: 'S\'il vous plaît', english: 'Please (formal)', lessonId: 'basics' },
  { id: 'b5', french: 'Oui / Non', english: 'Yes / No', lessonId: 'basics' },
  { id: 'b6', french: 'Je ne comprends pas', english: 'I don\'t understand', lessonId: 'basics' },
  { id: 'b7', french: 'Comment allez-vous ?', english: 'How are you? (formal)', lessonId: 'basics' },
  { id: 'b8', french: 'Très bien, merci', english: 'Very well, thanks', lessonId: 'basics' },
  { id: 'b9', french: 'Enchanté(e)', english: 'Nice to meet you', lessonId: 'basics' },
  { id: 'b10', french: 'Excusez-moi', english: 'Excuse me', lessonId: 'basics' },
  // Numbers & Time
  { id: 'n1', french: 'un, deux, trois', english: 'one, two, three', lessonId: 'numbers' },
  { id: 'n2', french: 'dix', english: 'ten', lessonId: 'numbers' },
  { id: 'n3', french: 'vingt', english: 'twenty', lessonId: 'numbers' },
  { id: 'n4', french: 'cent', english: 'hundred', lessonId: 'numbers' },
  { id: 'n5', french: 'Quelle heure est-il ?', english: 'What time is it?', lessonId: 'numbers' },
  { id: 'n6', french: 'Il est deux heures', english: 'It is 2 o\'clock', lessonId: 'numbers' },
  { id: 'n7', french: 'aujourd\'hui', english: 'today', lessonId: 'numbers' },
  { id: 'n8', french: 'demain', english: 'tomorrow', lessonId: 'numbers' },
  { id: 'n9', french: 'hier', english: 'yesterday', lessonId: 'numbers' },
  { id: 'n10', french: 'lundi, mardi...', english: 'Monday, Tuesday...', lessonId: 'numbers' },
  // Questions
  { id: 'q1', french: 'Comment vous appelez-vous ?', english: 'What is your name?', lessonId: 'questions' },
  { id: 'q2', french: 'Je m\'appelle...', english: 'My name is...', lessonId: 'questions' },
  { id: 'q3', french: 'Où est... ?', english: 'Where is...?', lessonId: 'questions' },
  { id: 'q4', french: 'Combien ça coûte ?', english: 'How much does it cost?', lessonId: 'questions' },
  { id: 'q5', french: 'Pourquoi ?', english: 'Why?', lessonId: 'questions' },
  { id: 'q6', french: 'Quand ?', english: 'When?', lessonId: 'questions' },
  { id: 'q7', french: 'Quoi ?', english: 'What?', lessonId: 'questions' },
  { id: 'q8', french: 'Qui ?', english: 'Who?', lessonId: 'questions' },
  { id: 'q9', french: 'Comment ?', english: 'How?', lessonId: 'questions' },
  { id: 'q10', french: 'Vous parlez anglais ?', english: 'Do you speak English?', lessonId: 'questions' },
  // Daily life
  { id: 'd1', french: 'l\'eau', english: 'water', lessonId: 'daily' },
  { id: 'd2', french: 'le pain', english: 'bread', lessonId: 'daily' },
  { id: 'd3', french: 'le café', english: 'coffee', lessonId: 'daily' },
  { id: 'd4', french: 'Je voudrais...', english: 'I would like...', lessonId: 'daily' },
  { id: 'd5', french: 'L\'addition, s\'il vous plaît', english: 'The bill, please', lessonId: 'daily' },
  { id: 'd6', french: 'Où sont les toilettes ?', english: 'Where is the bathroom?', lessonId: 'daily' },
  { id: 'd7', french: 'la gare', english: 'the train station', lessonId: 'daily' },
  { id: 'd8', french: 'l\'hôtel', english: 'the hotel', lessonId: 'daily' },
  { id: 'd9', french: 'Je cherche...', english: 'I am looking for...', lessonId: 'daily' },
  { id: 'd10', french: 'C\'est combien ?', english: 'How much is it?', lessonId: 'daily' },
  // Verbs
  { id: 'v1', french: 'être', english: 'to be', lessonId: 'verbs' },
  { id: 'v2', french: 'avoir', english: 'to have', lessonId: 'verbs' },
  { id: 'v3', french: 'aller', english: 'to go', lessonId: 'verbs' },
  { id: 'v4', french: 'faire', english: 'to do / make', lessonId: 'verbs' },
  { id: 'v5', french: 'Je vais bien', english: 'I am doing well', lessonId: 'verbs' },
  { id: 'v6', french: 'J\'ai faim', english: 'I am hungry', lessonId: 'verbs' },
  { id: 'v7', french: 'On y va ?', english: 'Shall we go?', lessonId: 'verbs' },
  { id: 'v8', french: 'Il faut...', english: 'One must... / It is necessary to...', lessonId: 'verbs' },
  { id: 'v9', french: 'pouvoir', english: 'to be able to / can', lessonId: 'verbs' },
  { id: 'v10', french: 'vouloir', english: 'to want', lessonId: 'verbs' },
  // Travel
  { id: 't1', french: 'à gauche', english: 'to the left', lessonId: 'travel' },
  { id: 't2', french: 'à droite', english: 'to the right', lessonId: 'travel' },
  { id: 't3', french: 'tout droit', english: 'straight ahead', lessonId: 'travel' },
  { id: 't4', french: 'la carte', english: 'the map', lessonId: 'travel' },
  { id: 't5', french: 'un billet', english: 'a ticket', lessonId: 'travel' },
  { id: 't6', french: 'l\'avion', english: 'the plane', lessonId: 'travel' },
  { id: 't7', french: 'le passeport', english: 'the passport', lessonId: 'travel' },
  { id: 't8', french: 'Je suis perdu(e)', english: 'I am lost', lessonId: 'travel' },
  { id: 't9', french: 'près de / loin de', english: 'near / far from', lessonId: 'travel' },
  { id: 't10', french: 'la douane', english: 'customs', lessonId: 'travel' },
]

export function getCardsForLesson(lessonId: string): Card[] {
  return cards.filter((c) => c.lessonId === lessonId)
}

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id)
}
