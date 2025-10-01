export interface RandomUserName {
  title: string;
  first: string;
  last: string;
}

export interface RandomUserPicture {
  large: string;
  medium: string;
  thumbnail: string;
}

export interface RandomUser {
  name: RandomUserName;
  picture: RandomUserPicture;
  email: string;
  phone: string;
}

export interface RandomUserApiResponse {
  results: RandomUser[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}