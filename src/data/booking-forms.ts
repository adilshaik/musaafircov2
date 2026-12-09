import type {
  BookingFormConfig,
  BookingTerms,
  FieldDef,
} from '@/lib/forms/types'

// Everything the booking UI asks is defined here: add or edit a question and
// the form, validation, and stored snapshot follow. Trip slugs listed in
// OVERRIDES only need to state what differs from DEFAULT_CONFIG.

// NOTE for the owner: the waiver wording below is a generic adaptation of the
// Kedarkantha form and has not been reviewed by a lawyer. Review it before launch.
const DEFAULT_TERMS: BookingTerms = {
  title: 'Terms, Conditions & Release of Liability Waiver',
  agreementLabel: 'I AGREE',
  clauses: [
    {
      heading: 'Nature of the Trip',
      body: 'I understand that this trip is organized by Musaafir Co., a travel and experiences company that curates and facilitates group travel experiences. The trip will be conducted as per the communicated itinerary, inclusions and package cost. I acknowledge that the journey involves group travel, accommodation and outdoor activities in remote and mountainous regions.',
    },
    {
      heading: 'Assumption of Risk',
      body: 'I understand that travel and outdoor activities in remote regions involve inherent risks. These may include altitude sickness, extreme cold or heat, adverse weather, slippery or difficult terrain, falls, injuries, dehydration, roadblocks and limited access to medical facilities or emergency assistance. I voluntarily accept these risks.',
    },
    {
      heading: 'Medical Fitness & Personal Responsibility',
      body: 'I confirm that I am physically and medically fit to take part in this trip. I agree to disclose existing medical conditions, allergies and medications, carry my personal medicines and follow all safety instructions given by the trip leaders. I understand that medical assistance and emergency evacuation may be limited in remote locations.',
    },
    {
      heading: 'Liability & Indemnity',
      body: 'To the extent permitted under applicable Indian law, I acknowledge the risks associated with this trip and accept responsibility for my own actions, undisclosed medical conditions and failure to follow safety instructions. Nothing in this waiver excludes liability that cannot legally be excluded, including liability arising from negligence or other wrongful conduct where applicable.',
    },
    {
      heading: 'Financial & Unforeseen Circumstances',
      body: 'I understand that payments are used for transportation, accommodation, guides and other third-party arrangements. In case of landslides, extreme weather, road closures, government restrictions or other unforeseen circumstances, the itinerary may be modified, delayed or cancelled in the interest of safety. Refunds, where applicable, will be assessed after deducting non-recoverable costs already incurred.',
    },
    {
      heading: 'Code of Conduct',
      body: 'I agree to respect fellow travellers, local communities, the environment and local customs. I will follow the directions of the trip leaders. Misconduct, including intoxication, harassment or behaviour that endangers others, may result in removal from the trip without refund.',
    },
    {
      heading: 'Cancellation & Refund',
      body: 'Cancellations must be requested in writing to Musaafir Co. Refund eligibility depends on how close to departure the request is made and on costs already committed to third parties. Payments may be non-refundable close to the departure date. The cancellation schedule communicated for this trip applies.',
    },
  ],
}

const TRAVELLER_FIELDS: FieldDef[] = [
  {
    type: 'text',
    name: 'fullName',
    label: 'Full Name (as per Govt ID)',
    required: true,
    placeholder: 'As printed on your government ID',
    maxLength: 100,
  },
  {
    type: 'number',
    name: 'age',
    label: 'Age',
    required: true,
    min: 5,
    max: 80,
    helpText: 'Travellers under 18 must be accompanied by a guardian on the trip.',
  },
  {
    type: 'radio',
    name: 'gender',
    label: 'Gender',
    required: true,
    options: [
      { value: 'female', label: 'Female' },
      { value: 'male', label: 'Male' },
      { value: 'prefer-not-to-say', label: 'Prefer not to say' },
    ],
  },
  {
    type: 'tel',
    name: 'phone',
    label: 'Phone Number (WhatsApp)',
    required: true,
    placeholder: '10-digit mobile number',
  },
  {
    type: 'tel',
    name: 'emergencyContactNumber',
    label: 'Emergency Contact Number',
    required: true,
  },
  {
    type: 'text',
    name: 'emergencyContactRelation',
    label: 'Emergency Contact Relation',
    required: true,
    placeholder: 'e.g. Mother, Spouse, Friend',
    maxLength: 60,
  },
  {
    type: 'textarea',
    name: 'medicalInfo',
    label: 'Any medical conditions in the past, severe allergies, or regular medications?',
    required: true,
    placeholder: 'Write "None" if there is nothing to declare',
  },
]

const DEFAULT_CONFIG: BookingFormConfig = {
  travellerFields: TRAVELLER_FIELDS,
  tripFields: [],
  terms: DEFAULT_TERMS,
  gstPercent: 5,
}

const TREK_FITNESS_FIELD: FieldDef = {
  type: 'radio',
  name: 'fitnessConfirmation',
  label:
    'This trek involves steep ascents, high altitude and cold weather. Are you comfortable undertaking it and do you confirm that you are physically fit to participate?',
  required: true,
  options: [
    { value: 'yes', label: 'Yes, I am comfortable and fit to participate.' },
    { value: 'no', label: 'No' },
  ],
  acceptedValues: ['yes'],
}

const HIGH_ALTITUDE_ROAD_TRIP_FIELD: FieldDef = {
  type: 'radio',
  name: 'fitnessConfirmation',
  label:
    'This trip involves long mountain-road journeys, high-altitude destinations, cold weather conditions and sightseeing above 13,000 ft. Are you comfortable undertaking these travel conditions and do you confirm that you are physically fit to participate?',
  required: true,
  options: [
    { value: 'yes', label: 'Yes, I am comfortable and fit to participate.' },
    { value: 'no', label: 'No' },
  ],
  acceptedValues: ['yes'],
}

const HIGH_ALTITUDE_TERMS: BookingTerms = {
  ...DEFAULT_TERMS,
  clauses: [
    ...DEFAULT_TERMS.clauses.slice(0, 3),
    {
      heading: 'Permits & Restricted Areas',
      body: 'I will provide accurate documents and information required for any permits. Access to restricted areas is subject to government permissions, security conditions and weather. Entry is not guaranteed, and alternative arrangements may be made if access is denied.',
    },
    ...DEFAULT_TERMS.clauses.slice(3),
  ],
}

type ConfigOverride = Partial<BookingFormConfig>

const OVERRIDES: Record<string, ConfigOverride> = {
  'kedarkantha-trek': { tripFields: [TREK_FITNESS_FIELD] },
  'triund-trek': { tripFields: [TREK_FITNESS_FIELD] },
  'spiti-valley-road-trip': {
    tripFields: [HIGH_ALTITUDE_ROAD_TRIP_FIELD],
    terms: HIGH_ALTITUDE_TERMS,
  },
}

export async function getBookingFormConfig(slug: string): Promise<BookingFormConfig> {
  return { ...DEFAULT_CONFIG, ...OVERRIDES[slug] }
}

/** Config used where no trip applies, e.g. editing saved traveller profiles. */
export async function getDefaultBookingFormConfig(): Promise<BookingFormConfig> {
  return DEFAULT_CONFIG
}
