import type { ClassItem, ClassType } from './types'

export const TYPE: Record<ClassType, string> = { lecture: 'Lecture', exercise: 'Exercise', laboratory: 'Laboratory', project: 'Project' }
export const SPAN: Record<ClassItem['span'], string> = { first: 'First half', second: 'Second half', whole: 'Whole semester' }
