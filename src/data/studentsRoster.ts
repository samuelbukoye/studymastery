import { YearGroup } from '@/types/tia';

export type ClassArm = 'Achievers' | 'Trailblazers';

export interface StudentAccount {
  id: string;
  admissionNo: string;
  fullName: string;
  gender: 'M' | 'F';
  yearGroup: YearGroup;
  arm: ClassArm;
  passcode: string;
}

export const ADMIN_PASSCODE = 'SB001';

export const STUDENTS_ROSTER: StudentAccount[] = [
  { id: "LRN-050", admissionNo: "LBIS/23/050", fullName: "Akinolowe Michelle", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "AM213" },
  { id: "LRN-051", admissionNo: "LBIS/23/051", fullName: "Odebunmi Nabilah", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "ON250" },
  { id: "LRN-052", admissionNo: "LBIS/23/052", fullName: "Olawale Farooq", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "OF287" },
  { id: "LRN-053", admissionNo: "LBIS/23/053", fullName: "Excel Joshua Joy", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "EJ324" },
  { id: "LRN-054", admissionNo: "LBIS/23/054", fullName: "Tella Al-Ameen", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "TA361" },
  { id: "LRN-055", admissionNo: "LBIS/23/055", fullName: "Abdulsalam Ruqoyah", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "AR398" },
  { id: "LRN-056", admissionNo: "LBIS/23/056", fullName: "Akinladenu George", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "AG435" },
  { id: "LRN-057", admissionNo: "LBIS/23/057", fullName: "Adeleke Fahd", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "AF472" },
  { id: "LRN-058", admissionNo: "LBIS/23/058", fullName: "Olagunju Baruch", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "OB509" },
  { id: "LRN-059", admissionNo: "LBIS/23/059", fullName: "Kolawole Samuel", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "KS546" },
  { id: "LRN-060", admissionNo: "LBIS/23/060", fullName: "Adegoke Eenan", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "AE583" },
  { id: "LRN-061", admissionNo: "LBIS/23/061", fullName: "Bello Abduljawad", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "BA620" },
  { id: "LRN-062", admissionNo: "LBIS/23/062", fullName: "Adekola Adejuwon", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "AA657" },
  { id: "LRN-063", admissionNo: "LBIS/23/063", fullName: "Adedamola Adepoju", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "AA694" },
  { id: "LRN-064", admissionNo: "LBIS/23/064", fullName: "Akinfenwa Tiwatope", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "AT731" },
  { id: "LRN-065", admissionNo: "LBIS/23/065", fullName: "Adebayo Mofeoluwa", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "AM768" },
  { id: "LRN-066", admissionNo: "LBIS/23/066", fullName: "Abdulkabir Temilola", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "AT805" },
  { id: "LRN-067", admissionNo: "LBIS/23/067", fullName: "Daudu Fadyl", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "DF842" },
  { id: "LRN-068", admissionNo: "LBIS/23/068", fullName: "Owolabi Inioluwa", gender: "F", yearGroup: 4, arm: "Achievers", passcode: "OI879" },
  { id: "LRN-069", admissionNo: "LBIS/23/069", fullName: "Bello Olamide", gender: "M", yearGroup: 4, arm: "Achievers", passcode: "BO916" },
  { id: "LRN-070", admissionNo: "LBIS/23/070", fullName: "Adedokun Abdulsalam", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "AA953" },
  { id: "LRN-071", admissionNo: "LBIS/23/071", fullName: "Oshewa Akintomiwa", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "OA990" },
  { id: "LRN-072", admissionNo: "LBIS/23/072", fullName: "Owolabi Zion", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "OZ127" },
  { id: "LRN-073", admissionNo: "LBIS/23/073", fullName: "Irebamiwa Junaid", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "IJ164" },
  { id: "LRN-074", admissionNo: "LBIS/23/074", fullName: "Flora Okafor", gender: "F", yearGroup: 4, arm: "Trailblazers", passcode: "FO201" },
  { id: "LRN-075", admissionNo: "LBIS/23/075", fullName: "Bello Abdulbaqqi", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "BA238" },
  { id: "LRN-076", admissionNo: "LBIS/23/076", fullName: "Adebisi Aishat", gender: "F", yearGroup: 4, arm: "Trailblazers", passcode: "AA275" },
  { id: "LRN-077", admissionNo: "LBIS/23/077", fullName: "Bello Abduljawad", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "BA312" },
  { id: "LRN-078", admissionNo: "LBIS/23/078", fullName: "Ayomide Nifemi", gender: "F", yearGroup: 4, arm: "Trailblazers", passcode: "AN349" },
  { id: "LRN-079", admissionNo: "LBIS/23/079", fullName: "Ajala Destiny", gender: "F", yearGroup: 4, arm: "Trailblazers", passcode: "AD386" },
  { id: "LRN-080", admissionNo: "LBIS/23/080", fullName: "Umeakuana Christabel Chisom", gender: "F", yearGroup: 4, arm: "Trailblazers", passcode: "UC423" },
  { id: "LRN-081", admissionNo: "LBIS/23/081", fullName: "Tewogbade Queen Morire", gender: "F", yearGroup: 4, arm: "Trailblazers", passcode: "TQ460" },
  { id: "LRN-082", admissionNo: "LBIS/23/082", fullName: "Ibrahim Muhammad", gender: "M", yearGroup: 4, arm: "Trailblazers", passcode: "IM497" },
  { id: "LRN-083", admissionNo: "LBIS/22/083", fullName: "Ogundipe Abdulsubur", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "OA534" },
  { id: "LRN-084", admissionNo: "LBIS/22/084", fullName: "Thamin Kolapo Oladoye", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "TK571" },
  { id: "LRN-085", admissionNo: "LBIS/22/085", fullName: "Fagbemi Israel", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "FI608" },
  { id: "LRN-086", admissionNo: "LBIS/22/086", fullName: "Lawal Olabode Yusuf", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "LO645" },
  { id: "LRN-087", admissionNo: "LBIS/22/087", fullName: "Akinwale Christianah", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "AC682" },
  { id: "LRN-088", admissionNo: "LBIS/22/088", fullName: "Ogundele Ewaoluwa", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "OE719" },
  { id: "LRN-089", admissionNo: "LBIS/22/089", fullName: "Adekunle Gianna", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "AG756" },
  { id: "LRN-090", admissionNo: "LBIS/22/090", fullName: "Okeyode Toluwase", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "OT793" },
  { id: "LRN-091", admissionNo: "LBIS/22/091", fullName: "Agunbiade Ebunoluwa", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "AE830" },
  { id: "LRN-092", admissionNo: "LBIS/22/092", fullName: "Oladoke Purity", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "OP867" },
  { id: "LRN-093", admissionNo: "LBIS/22/093", fullName: "Ibrahim Ademola Jamal", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "IA904" },
  { id: "LRN-094", admissionNo: "LBIS/22/094", fullName: "Temilola Abdulateef", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "TA941" },
  { id: "LRN-095", admissionNo: "LBIS/22/095", fullName: "Temilola Abdulazeez", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "TA978" },
  { id: "LRN-096", admissionNo: "LBIS/22/096", fullName: "Anyawu Donald", gender: "M", yearGroup: 5, arm: "Achievers", passcode: "AD115" },
  { id: "LRN-097", admissionNo: "LBIS/22/097", fullName: "Kanyinsola Oladoye", gender: "F", yearGroup: 5, arm: "Achievers", passcode: "KO152" },
  { id: "LRN-098", admissionNo: "LBIS/22/098", fullName: "Salawu Aisha", gender: "F", yearGroup: 5, arm: "Trailblazers", passcode: "SA189" },
  { id: "LRN-099", admissionNo: "LBIS/22/099", fullName: "Abdulsamad Kolade Oladoye", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "AK226" },
  { id: "LRN-100", admissionNo: "LBIS/22/100", fullName: "Oladele Iman Tiwatope", gender: "F", yearGroup: 5, arm: "Trailblazers", passcode: "OI263" },
  { id: "LRN-101", admissionNo: "LBIS/22/101", fullName: "Azeezat Temilola", gender: "F", yearGroup: 5, arm: "Trailblazers", passcode: "AT300" },
  { id: "LRN-102", admissionNo: "LBIS/22/102", fullName: "Fiwasewa Onipinsaiye Davies", gender: "F", yearGroup: 5, arm: "Trailblazers", passcode: "FO337" },
  { id: "LRN-103", admissionNo: "LBIS/22/103", fullName: "Durosimi Richard", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "DR374" },
  { id: "LRN-104", admissionNo: "LBIS/22/104", fullName: "Bayan Yusuff", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "BY411" },
  { id: "LRN-105", admissionNo: "LBIS/22/105", fullName: "Ishola Edward", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "IE448" },
  { id: "LRN-106", admissionNo: "LBIS/22/106", fullName: "Okikiola Jason", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "OJ485" },
  { id: "LRN-107", admissionNo: "LBIS/22/107", fullName: "Abideen Hafiz", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "AH522" },
  { id: "LRN-108", admissionNo: "LBIS/22/108", fullName: "Oladayo Marvelous", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "OM559" },
  { id: "LRN-109", admissionNo: "LBIS/22/109", fullName: "Maryam Salami", gender: "F", yearGroup: 5, arm: "Trailblazers", passcode: "MS596" },
  { id: "LRN-110", admissionNo: "LBIS/22/110", fullName: "Ogundeyi Kolade", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "OK633" },
  { id: "LRN-111", admissionNo: "LBIS/22/111", fullName: "Aiyeleso Okikiola", gender: "M", yearGroup: 5, arm: "Trailblazers", passcode: "AO670" },
  { id: "LRN-112", admissionNo: "LBIS/21/112", fullName: "Ogunsiji Itunuoluwa Peculiar", gender: "F", yearGroup: 6, arm: "Achievers", passcode: "OI707" },
  { id: "LRN-113", admissionNo: "LBIS/21/113", fullName: "Akinola Aliyah", gender: "F", yearGroup: 6, arm: "Achievers", passcode: "AA744" },
  { id: "LRN-114", admissionNo: "LBIS/21/114", fullName: "Odediran Joel", gender: "M", yearGroup: 6, arm: "Achievers", passcode: "OJ781" },
  { id: "LRN-115", admissionNo: "LBIS/21/115", fullName: "Babatunde Fareedah", gender: "F", yearGroup: 6, arm: "Achievers", passcode: "BF818" },
  { id: "LRN-116", admissionNo: "LBIS/21/116", fullName: "Jimoh Aisha", gender: "F", yearGroup: 6, arm: "Achievers", passcode: "JA855" },
  { id: "LRN-117", admissionNo: "LBIS/21/117", fullName: "Adeyeye Olamide Grace", gender: "F", yearGroup: 6, arm: "Achievers", passcode: "AO892" },
  { id: "LRN-118", admissionNo: "LBIS/21/118", fullName: "Akanle Dora Araoluwa", gender: "F", yearGroup: 6, arm: "Achievers", passcode: "AD929" },
];

export interface LoggedInSession {
  role: 'student' | 'admin';
  id: string;
  fullName: string;
  yearGroup: YearGroup;
  arm?: ClassArm;
  passcode: string;
}

export function authenticatePasscode(rawInput: string): LoggedInSession | null {
  const cleaned = String(rawInput ?? '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (!cleaned) return null;
  if (cleaned === ADMIN_PASSCODE) {
    return {
      role: 'admin',
      id: 'ADMIN-SB001',
      fullName: 'Mr. Samuel Bukoye (Admin)',
      yearGroup: 4,
      passcode: ADMIN_PASSCODE,
    };
  }
  const found = STUDENTS_ROSTER.find((s) => s.passcode.toUpperCase() === cleaned);
  if (!found) return null;
  return {
    role: 'student',
    id: found.id,
    fullName: found.fullName,
    yearGroup: found.yearGroup,
    arm: found.arm,
    passcode: found.passcode,
  };
}
