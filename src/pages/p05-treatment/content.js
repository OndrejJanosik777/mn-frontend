export const descriptions = {
  'klassische-massage': {
    intro: 'Wo spüren Sie Verspannungen? Vor der Massage besprechen wir, welche Körperbereiche im Mittelpunkt stehen und wie kräftig die Berührungen sein dürfen.',
    method: 'Mit Streichungen, Knetungen und gezieltem Druck arbeite ich an der Muskulatur. Für eine Teilkörpermassage können wir uns etwa auf den Rücken und den Nacken konzentrieren. Bei einer Ganzkörpermassage beziehen wir weitere Bereiche ein.',
    topics: ['Nacken, Schultern und Rücken', 'Beanspruchte Muskeln und Beweglichkeit', 'Narben und empfindliche Körperstellen', 'Entspannung nach körperlicher Belastung'],
    booking: [[2, 60], [3, 90]],
  },
  fussreflexzonenmassage: {
    intro: 'Bei der klassischen Fussreflexzonen-Massage stehen Ihre Füsse im Mittelpunkt. Ich arbeite mit den Fingerkuppen an der Fusssohle, am Fussrücken und entlang der Fusskanten.',
    method: 'Die Reflexzonenlehre ordnet einzelnen Bereichen des Fusses verschiedene Körperregionen zu. Ich orientiere mich an dieser Einteilung und passe den Druck an Ihre Rückmeldungen an.',
    topics: ['Empfindliche Stellen am Fuss', 'Muskelspannung und Körpergefühl', 'Erholungsphasen und Schlaf', 'Belastungen im Alltag'],
    booking: [[4, 60]],
  },
  energiebehandlung: {
    title: 'Energiebehandlung',
    subtitle: 'Heimkehr zum Körper',
    intro: 'Wann haben Sie zuletzt in Ruhe wahrgenommen, wie sich Ihr Körper anfühlt? In der Energiebehandlung nehmen wir uns Zeit dafür.',
    method: 'Zu Beginn besprechen wir Ihr Anliegen. Während der Sitzung richten Sie Ihre Aufmerksamkeit auf den Körper und auf Empfindungen wie Wärme, Anspannung oder Ruhe. Zum Abschluss können Sie Ihre Eindrücke mit mir besprechen.',
    topics: ['Innere Unruhe und Anspannung', 'Erschöpfung im Alltag', 'Umgang mit belastenden Gefühlen', 'Bewusste Körperwahrnehmung'],
    booking: [[8, 90]],
  },
  'reflektorische-lymphdrainage': {
    intro: 'Die reflektorische Lymphdrainage ist eine besonders sanfte Form der Arbeit an den Fussreflexzonen.',
    method: 'Ich behandle die Zonen, die in der Reflexzonenlehre dem Lymphsystem zugeordnet werden. Die Griffe folgen einem ruhigen Rhythmus. Im Vorgespräch klären wir, ob diese Form der Berührung zu Ihrem Anliegen passt.',
    topics: ['Wunsch nach einer sanften Fussbehandlung', 'Stress und innere Anspannung', 'Ruhephasen nach körperlicher Belastung'],
    booking: [[5, 60]],
  },
  'psychozonen-massage': {
    title: 'Psychozonen-Massage am Fuss',
    intro: 'Wie erleben Sie Stress im Körper? Diese Massage verbindet die Arbeit an ausgewählten Zonen der Füsse mit der bewussten Wahrnehmung von Anspannung und Entspannung.',
    method: 'Wir beginnen mit einem Gespräch über Ihre aktuelle Situation. Anschliessend behandle ich einzelne Bereiche Ihrer Füsse mit ruhigen Berührungen. Sie bestimmen mit, wie intensiv die Massage sein darf.',
    topics: ['Anspannung vor Prüfungen', 'Schwierigkeiten beim Abschalten', 'Konzentration und innere Ruhe', 'Emotionale Belastung'],
    booking: [[6, 60]],
  },
  'praenatale-metamorphose': {
    intro: 'Die pränatale Metamorphose beschäftigt sich mit der Vorstellung, dass frühe Erfahrungen unsere Lebensgeschichte mitprägen.',
    method: 'Bei dieser Methode berühre ich die Innenkanten der Füsse, die Hände und den Kopf mit feinen Bewegungen. Sie können während der Sitzung in Ruhe liegen und Ihren Empfindungen nachgehen.',
    topics: ['Persönliche Veränderungen', 'Erfahrungen rund um Geburt und Familie', 'Zeiten der Erschöpfung', 'Begleitung in Übergangsphasen'],
    booking: [[7, 60]],
  },
  'naturheilkundliche-diagnostik': {
    title: 'Naturheilkundliche Diagnostik und Beratung TEN',
    intro: 'Bei der ersten Konsultation sprechen wir über Ihre Beschwerden, Ihre Vorgeschichte und Ihren Alltag. In meiner Praxis arbeite ich mit Methoden der Traditionellen Europäischen Naturheilkunde (TEN).',
    method: 'Wir besprechen gemeinsam, welche Beobachtungen und Untersuchungen für Ihre Fragestellung sinnvoll sind. Dazu können eine Betrachtung der Zunge, eine Pulstastung und mit Ihrem Einverständnis Aufnahmen von Gesicht oder Iris gehören.',
    topics: ['Ausführliches Gespräch über Ihr Anliegen', 'Auswahl der Untersuchungen', 'Besprechung der Beobachtungen und Ihrer Ziele', 'Planung der nächsten Schritte und gegebenenfalls eine erste Behandlung'],
    booking: [[1, 45]],
  },
};

export const methods = [
  ['Humoralmedizin', 'Die historische Vier-Säfte-Lehre gehört zu den Grundlagen der TEN. Sie dient hier als traditionelles Modell für die Betrachtung der Konstitution.', 1],
  ['Iris, Puls und Zunge', 'Ich betrachte die Iris und die Zunge und taste den Puls. Diese Beobachtungen ergänzen unser Gespräch.', 2],
  ['Antlitzanalyse', 'Bei dieser Methode betrachte ich Merkmale des Gesichts, etwa die Hautfarbe und die Hautstruktur.', 3],
  ['Ernährung und Diätetik', 'Wir schauen uns Ihre Mahlzeiten und Gewohnheiten an und besprechen, was sich im Alltag umsetzen lässt.', 4],
  ['Bachblüten', 'Die Auswahl der Blütenessenzen orientiert sich an Ihrer Beschreibung der aktuellen emotionalen Situation.', 5],
  ['Phytotherapie', 'Die Pflanzenheilkunde befasst sich mit Heilpflanzen und ihren Zubereitungen, etwa Tees und Tinkturen.'],
  ['Schüsslersalze', 'Hier geht es um Mineralsalze in homöopathischer Aufbereitung.'],
  ['Orthomolekulare Medizin', 'Im Mittelpunkt stehen Fragen zur Versorgung mit Vitaminen, Mineralstoffen und anderen Nährstoffen.'],
  ['Baunscheidtieren', 'Bei diesem Verfahren wird die Haut mit feinen Nadeln gereizt und anschliessend mit einem speziellen Öl behandelt.', 6],
  ['Blutegeltherapie', 'Bei dieser Behandlung werden medizinische Blutegel an ausgewählten Körperstellen angesetzt.', 7],
  ['Schröpfen', 'Schröpfgläser erzeugen einen Unterdruck auf der Haut. Vorab besprechen wir die unterschiedlichen Verfahren.', 8],
];
