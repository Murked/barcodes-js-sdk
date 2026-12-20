import { ApiClient } from "../core/client";
import {
    CustomsEstimateBody,
    CustomsEstimateResponse,
    CustomsTariffsQuery,
    CustomsTariffsResponse,
} from "../types";

export function createCustomsEndpoints(client: ApiClient) {
    return {
        tariffs(query?: CustomsTariffsQuery) {
            return client.get<CustomsTariffsResponse>(`/customs/tariffs`, query);
        },

        estimate(body: CustomsEstimateBody) {
            return client.post<CustomsEstimateResponse>(`/customs/estimate`, body);
        },
    };
}
