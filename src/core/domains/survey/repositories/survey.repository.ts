import type { Repository } from "@/core/shared/repositories/repository";
import type { Survey, SurveyPin } from "../entities/survey";

export interface SurveyRepository extends Repository<Survey> {
  findByOrganizationId(organizationId: string): Promise<Survey[]>;
}

export interface SurveyPinRepository extends Repository<SurveyPin> {
  findBySurveyId(surveyId: string): Promise<SurveyPin[]>;
  findConfirmedBySurveyId(surveyId: string): Promise<SurveyPin[]>;
}
