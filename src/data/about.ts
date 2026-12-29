/*
  Dáta sekcie „O mne" — editovateľné v admin paneli (/admin → O mne)
  alebo v about.json (zručnosti, štatistiky, klienti).
*/
import data from './about.json';

export const skills = data.skills;
export const stats = data.stats;
export const clients = data.clients;
