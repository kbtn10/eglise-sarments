export const SEASON = '2026-2027'
export const FAMILY_CHOICES = ['Célibataire', 'Union civile', "Mariage à l’église", 'Autre situation']
export const RECEIVED_CHOICES = ['Aucun', 'Baptême', 'Première Communion']
export const REQUESTED_CHOICES = ['Baptême', 'Confirmation', 'Première Communion']
export const HELP_CHOICES = ['Comme parent catéchiste', 'Autre activité (logistique, lecture, transport, etc)', 'Pas disponible']
// Labels, order and required fields follow the supplied paper form.
export const IDENTITY_FIELDS = [
  ['nom_enfant', "Nom (en MAJUSCULES) de l’enfant", true],
  ['prenom_enfant', "Prénom de l’enfant", true],
  ['date_naissance', "Date de naissance de l’enfant", true, 'date'],
  ['lieu_naissance', 'Lieu de naissance', true],
  ['adresse', 'Adresse', true],
  ['ecole_classe', 'Ecole et classe', true],
  ['paroisse_residence', 'Paroisse de résidence', true, 'text', 'OU celle où vous avez l’habitude d’aller si vous n’en avez pas'],
  ['nom_mere', 'Nom et prénom de la mère', true],
  ['gsm', 'Numéro de GSM', true, 'tel', 'Sera utilisé pour des communications via WhatsApp'],
  ['email', 'Email', true, 'email'],
  ['nom_pere', 'Nom et prénom du père', true],
  ['gsm_2', 'Numéro de GSM 2', false, 'tel', 'Sera utilisé pour des communications via WhatsApp'],
  ['email_2', 'Email 2', false, 'email'],
]
export const OTHER_FIELDS = [
  ['situation_autre', 'Autre situation', false],
  ['parcours', "J’inscris mon enfant à", true],
  ['engagement', 'Je m’engage à ce que mon enfant participe à toutes les rencontres et à la retraite des SIC', true],
  ['details_sacrements', 'Si votre enfant a déjà reçu un sacrement, nom de la paroisse et date de célébration', false],
  ['remarques', 'Remarques éventuelles', false],
]
export const GROUP_FIELDS = [
  ['situation_familiale', 'Situation familiale', FAMILY_CHOICES, true],
  ['sacrements_recus', 'Mon enfant a déjà reçu un ou plusieurs sacrements', RECEIVED_CHOICES, true],
  ['sacrements_souhaites', 'Je souhaite que mon enfant reçoive le ou les sacrements suivants :', REQUESTED_CHOICES, false],
  ['aide', 'Je propose mon aide :', HELP_CHOICES, false],
]

export function formValues(form) {
  const values = Object.fromEntries(form.entries())
  for (const [name] of GROUP_FIELDS) values[name] = form.getAll(name)
  return values
}

export function validateRegistration(input, today = new Date().toISOString().slice(0, 10)) {
  const errors = {}, values = {}
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { errors: { form: 'Formulaire invalide.' }, values }
  for (const [name, , required] of [...IDENTITY_FIELDS, ...OTHER_FIELDS]) {
    const value = typeof input[name] === 'string' ? input[name].trim() : ''
    const max = name === 'remarques' ? 3000 : ['details_sacrements', 'adresse', 'engagement', 'parcours'].includes(name) ? 500 : 200
    if (input[name] != null && typeof input[name] !== 'string') errors[name] = 'Ce champ doit contenir du texte.'
    if (required && !value) errors[name] = 'Veuillez remplir ce champ.'
    if (value.length > max) errors[name] = `Maximum ${max} caractères.`
    if (/\p{Cc}/u.test(value.replace(/[\n\r\t]/g, ''))) errors[name] = 'Ce champ contient des caractères invalides.'
    values[name] = value
  }
  for (const name of ['email', 'email_2']) {
    if (values[name] && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[name])) errors[name] = 'Adresse e-mail invalide.'
  }
  for (const name of ['gsm', 'gsm_2']) {
    if (values[name] && (!/^[+\d\s().\/-]+$/.test(values[name]) || values[name].replace(/\D/g, '').length < 6 || values[name].replace(/\D/g, '').length > 18)) errors[name] = 'Numéro de téléphone invalide.'
  }
  const birth = values.date_naissance
  if (birth && (!/^\d{4}-\d{2}-\d{2}$/.test(birth) || !Number.isFinite(Date.parse(birth)) || new Date(birth).toISOString().slice(0, 10) !== birth || birth > today || birth < '1900-01-01')) errors.date_naissance = 'Date de naissance invalide.'
  for (const [name, , options, required] of GROUP_FIELDS) {
    const list = input[name]
    if (!Array.isArray(list) || list.some(x => !options.includes(x))) errors[name] = 'Veuillez vérifier les choix de cette rubrique.'
    values[name] = Array.isArray(list) ? options.filter(x => list.includes(x)) : []
    if (required && !values[name].length) errors[name] = 'Veuillez sélectionner au moins un choix.'
  }
  if (values.sacrements_recus.includes('Aucun') && values.sacrements_recus.length > 1) errors.sacrements_recus = '« Aucun » ne peut pas être combiné avec un sacrement.'
  if (values.aide.includes('Pas disponible') && values.aide.length > 1) errors.aide = '« Pas disponible » ne peut pas être combiné avec une proposition d’aide.'
  values.nom_enfant = values.nom_enfant.toLocaleUpperCase('fr-BE')
  return { errors, values }
}
