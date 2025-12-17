import { CvExperienceSchemaType } from "@/screens/app/secretarias/cope/contratado/myCV/types"
import { create } from "zustand"

export interface ExperienceData extends CvExperienceSchemaType {}

interface ExperienceState {
	dbExperiences: ExperienceData[]
	localExperiences: ExperienceData[]

	// Getter
	addCloudExperience: (experience: ExperienceData) => void
	addManyDbExperience: (experiences: ExperienceData[]) => void

	// Local CRUD
	addLocalExperience: (experience: ExperienceData) => void
	removeLocalExperience: (index: number) => void
	updateLocalExperience: (index: number, updates: Partial<ExperienceData>) => void

	// Geral
	resetLocalExperiences: () => void
}

export const useExperienceStore = create<ExperienceState>((set, get) => ({
	dbExperiences: [],
	localExperiences: [],

	// Getter que junta DB + Local
	addCloudExperience: (experience) =>
		set((state) => ({
			dbExperiences: [...state.dbExperiences, { ...experience, isTemporary: true }],
		})),

	// ===== LOCAL CRUD =====

	addManyDbExperience: (experiences) =>
		set({
			dbExperiences: [...experiences],
		}),

	addLocalExperience: (experience) =>
		set((state) => ({
			localExperiences: [...state.localExperiences, { ...experience, isTemporary: true }],
		})),

	removeLocalExperience: (index) =>
		set((state) => ({
			localExperiences: state.localExperiences.filter((_, i) => i !== index),
		})),

	updateLocalExperience: (index, updates) =>
		set((state) => ({
			localExperiences: state.localExperiences.map((exp, i) => (i === index ? { ...exp, ...updates } : exp)),
		})),

	// ===== RESET =====
	resetLocalExperiences: () => set((state) => ({ localExperiences: [...state.dbExperiences] })),
}))
