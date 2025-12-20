import type { AxiosPromise } from "axios";
import { HTTPClient } from "@shared/clients/Client.ts";

export interface Profile {
  id: string;
  name: string;
  level: number;
  gold: number;
  location: string;
}

export interface CreateProfile {
  name: string;
}

export interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  rewardMultiplier: number;
  type: string;
}

export interface GetAllLocationsResponse {
  items: Location[];
}

class WilsonClient {
  private readonly baseUrl: string;

  constructor() {
    this.baseUrl = "/api";
  }

  public GetProfiles = async (): Promise<AxiosPromise<Profile[]>> => {
    return HTTPClient.get(this.baseUrl + "/v1/profiles");
  };

  public CreateProfile = async (
    request: CreateProfile,
  ): Promise<AxiosPromise<Profile>> => {
    return HTTPClient.post(this.baseUrl + "/v1/profiles", request);
  };

  public GetLocation = async (
    locationId: string,
  ): Promise<AxiosPromise<Location>> => {
    return HTTPClient.get(this.baseUrl + `/v1/locations/${locationId}`);
  };

  public GetAllLocations = async (): Promise<
    AxiosPromise<GetAllLocationsResponse>
  > => {
    return HTTPClient.get(this.baseUrl + "/v1/locations");
  };
}

export const StrandedClient = new WilsonClient();
