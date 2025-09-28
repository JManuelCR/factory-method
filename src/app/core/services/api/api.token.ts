import { InjectionToken } from "@angular/core";
import { ApiService } from "./api.service";

export const API_SERVICE = new InjectionToken<ApiService>('API_SERVICE');