
export interface User {
  id: number;
  username: string;
}

export interface Ensayo {
  id: string;
  user_id: number;
  campaign: string;
  region: string;
  country: string;
  crop: string;
  name: string;
}

export interface Tratamiento {
  id: string;
  ensayo_id: string;
  name: string;
  dose: string;
  application_moment: string;
}
