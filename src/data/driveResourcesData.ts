import type { ExamLevel, TextbookId } from '../types/learning';

export interface DriveLinkItem {
  label: string;
  id: string;
  kind: 'folder' | 'file';
  url: string;
}

export interface DriveHskLevelPack {
  level: Exclude<ExamLevel, 'ALL'>;
  folderId: string;
  folderUrl: string;
  exams: DriveLinkItem[];
}

export const DRIVE_ROOT_FOLDER = {
  id: '1fZKaQ2dEts4Ij6C2ZwoUFWOsCuyizH4K',
  url: 'https://drive.google.com/drive/folders/1fZKaQ2dEts4Ij6C2ZwoUFWOsCuyizH4K?usp=sharing',
};

export const DRIVE_TEXTBOOK_ROOT_FOLDER = {
  id: '1ACq24oFQAPyfdZpHFkb6V19Km4vmRP0S',
  url: 'https://drive.google.com/drive/folders/1ACq24oFQAPyfdZpHFkb6V19Km4vmRP0S',
};

export const DRIVE_HSK_ROOT_FOLDER = {
  id: '16Yrqeyxzh5SfR5X9-G_5YYvbA6otHBeU',
  url: 'https://drive.google.com/drive/folders/16Yrqeyxzh5SfR5X9-G_5YYvbA6otHBeU',
};

const folderItem = (label: string, id: string): DriveLinkItem => ({
  label,
  id,
  kind: 'folder',
  url: `https://drive.google.com/drive/folders/${id}`,
});

const fileItem = (label: string, id: string): DriveLinkItem => ({
  label,
  id,
  kind: 'file',
  url: `https://drive.google.com/file/d/${id}/view?usp=drive_web`,
});

export const DRIVE_HSK_PACKS: DriveHskLevelPack[] = [
  {
    level: 'HSK 1',
    folderId: '1tB697-tZGfnqKFagT9IBJIEh45Ghw6DL',
    folderUrl: 'https://drive.google.com/drive/folders/1tB697-tZGfnqKFagT9IBJIEh45Ghw6DL',
    exams: [
      folderItem('Đề 1', '1C1deeZotL7Pu-TZNKmfJ8gwgt4hPB5X6'),
      folderItem('Đề 2', '1EXM00RA_3sb-PHoQBgnOEScbiD0prqTK'),
      folderItem('Đề 3', '1XJ97N1Hw8RfFP6_KblMISRDSx6coGRrO'),
      folderItem('Đề 4', '18lHWe7RNJBKmPEfZD1LTkTsJOn9Mw3lE'),
      folderItem('Đề 5', '1XjtadLwjcpjfNCsFnHpm8FCyJqO5mwIS'),
      folderItem('Đề 6', '1p4ovXEoSzQq3z9v_0mcDyV84mb_NvW3G'),
      folderItem('Đề 7', '1W39RxgdHoDqGfJmA2DzlEPuM1PWOguSM'),
      folderItem('Đề 8', '1tDQT2H_5o92jo1f6EhPYLFCujVpzPA4F'),
      folderItem('Đề 9', '1cfmGElWhnpdUlhJRAQEmwFQ3L32xLFlS'),
      folderItem('Đề 10', '1GkHJQELtGtLfK4nWwTOTGartGgEXAPgt'),
      folderItem('Đề 11', '1S4q-sj2nBtVFN4qdXUMiEVzEJyl3eQu5'),
      folderItem('Đề 12', '1h9A6EM4LvXEctMjBI6ZfSufrRoVN8gGm'),
      folderItem('Đề 13', '1XgBVQfKnRyUK8Yv0YdnK02Zzm_5azJCT'),
      folderItem('Đề 14', '1VXJ_qw0UUMIn3erNrhYyEGRyr30CEs6e'),
      folderItem('Đề 15', '1ET2EDKQKZCGGH84plWp8NCt0oshzadam'),
    ],
  },
  {
    level: 'HSK 2',
    folderId: '1ZFOZXQEFGHH8SkRx2WKHOz7WLPHfTexJ',
    folderUrl: 'https://drive.google.com/drive/folders/1ZFOZXQEFGHH8SkRx2WKHOz7WLPHfTexJ',
    exams: [
      folderItem('Đề 1', '11pKYkptlLUq1Z0ARRrFonN6DDdmIS6zY'),
      folderItem('Đề 2', '1FVf6cA09ROkzg_r3EU42WDIq8429kR2H'),
      folderItem('Đề 3', '13y0-eOIjCZDuW8ZUbvoZJdlDTOYGENvC'),
      folderItem('Đề 4', '1elBi4nfnpsINTiuOffYvcAYW4_qcJO45'),
      folderItem('Đề 5', '10TIJYw7IErNqWWaUrxHgFHgyhwNw8jnx'),
      folderItem('Đề 6', '11kgGNR7ACZE3ssBCihe1wsl8lZGEd7X9'),
      folderItem('Đề 7', '1-yGPxf5woFCXDhEngnQ-_kTGRYTD72yC'),
      folderItem('Đề 8', '1r3Emho3kp_wC1f98-DajJFwyN4BNoji1'),
      folderItem('Đề 9', '1u3fmipAnBFL7_ifOF15AbbViZVtgYYbP'),
      folderItem('Đề 10', '1R8Soc18S1LCTgy12z4R6JWNPK3pxUA_w'),
      folderItem('Đề 11', '1s6zA4_jmrINS-GF8WlQYI4WtFIp1Wgj8'),
      folderItem('Đề 12', '1HB2E1UOdpWk3h9tIDvVWUe33F4LRbN1R'),
    ],
  },
  {
    level: 'HSK 3',
    folderId: '1WF1EQQGEkb7kqYImntc0-81H3ogn7Ogn',
    folderUrl: 'https://drive.google.com/drive/folders/1WF1EQQGEkb7kqYImntc0-81H3ogn7Ogn',
    exams: [
      folderItem('Đề 1', '1jsCn3mYQ2E4mT9E83Nyu5oLbEkXwPB4L'),
      folderItem('Đề 2', '1jQcqrB-Wrpg6tiqT3_nO8osmq5NBVBxG'),
      folderItem('Đề 3', '1USejyLJ6KADsKOHaMPWk5PEuRP80ZbCb'),
      folderItem('Đề 4', '1w4Bg3hWMbKi4ZIubmeGqQiL1U_Bq7TLI'),
      folderItem('Đề 5', '1S7GEc-09dmxSnPrVlAUaGn0_SxGKrN7f'),
      folderItem('Đề 6', '1eQibMnASeQcDzTzThcIRftO_VMxM8sLI'),
      folderItem('Đề 7', '13bVYfTu5vPILvFTGcd_N_qC40gVR0Ubx'),
      folderItem('Đề 8', '1TK8gHHB36wufcUgru7pCEhXazZDKu4vU'),
      folderItem('Đề 9', '1JpkHD8wVZ1R711ruLlxduVLYM7Lt-KRm'),
      folderItem('Đề 10', '1WzwdVzJ_kBZcgMdGzCyfjWbCA3eO7MxK'),
      folderItem('Đề 11', '1N2YCHjdoNENUuETh6dz0L-1NweY-QMm5'),
      folderItem('Đề 12', '1NRrqjsRnt3-vodORecrEXSrQkAOXak7E'),
      folderItem('Đề 13', '105koDhR8iWFgrS-EnXBvzh3mSeJqVegb'),
      folderItem('Đề 14', '1OPSg78w-hMJj33463B9clO6vdOi2LWIt'),
    ],
  },
  {
    level: 'HSK 4',
    folderId: '1Qy4dmvcOPDh25n12RKe23UeSLU0nzNn8',
    folderUrl: 'https://drive.google.com/drive/folders/1Qy4dmvcOPDh25n12RKe23UeSLU0nzNn8',
    exams: [
      folderItem('Đề 1', '1qENsUtujL5xyNvFPEwK2nTLkne_FbVwR'),
      folderItem('Đề 2', '1W6LfkrKJNqCxhHLvS96A4sb10BD0YU1A'),
      folderItem('Đề 3', '1DErcCYXFwwCMuB84bwmM6WaU1PAjo3-r'),
      folderItem('Đề 4', '1NR1pbZN-zOyN-f0I3omDgTwjriUWMp-4'),
      folderItem('Đề 5', '1NhbEnrZ1OMsTDncpFr4YL9c8mV3N7W-i'),
      folderItem('Đề 6', '1xk16qLB86E4ykIuDAzMXWUM_DXk5fFtI'),
      folderItem('Đề 7', '1vB3fD4o4B_yNVhaFcjQbBxWCS7jy06Sh'),
      folderItem('Đề 8', '1HRBfCYWHCfLQyL3NBaXBol1NF7zHU42Z'),
      folderItem('Đề 9', '1-yLuVexddQhhHM4LrT-qDyrFN9V_d8D_'),
      folderItem('Đề 10', '1WFYt4X6hZ6p65F8ChSSkDqX1whLdngQd'),
      folderItem('Đề 11', '16BRN1AMvWQz2zOTqKOaWZv7os3bannDt'),
      folderItem('Đề 12', '1iPAguYaoP6qmOV6fjku4zA4wVvfXiT8E'),
    ],
  },
  {
    level: 'HSK 5',
    folderId: '1I1DTsPR235gnLtysIM0Q4CubsJL4z4Fk',
    folderUrl: 'https://drive.google.com/drive/folders/1I1DTsPR235gnLtysIM0Q4CubsJL4z4Fk',
    exams: [
      folderItem('Đề 1', '1owNOkhd-EkF9_38dqAl4Sb_HrYqW2Xls'),
      folderItem('Đề 2', '11_TcOjDAcsMJGuuJSG7-BbH7vcLwcoHf'),
      folderItem('Đề 3', '1p_XVJYrfNmd18WNbAIWBpQtloruakOBv'),
      folderItem('Đề 4', '1LPVu845IrJNEdLEtoFP71hFaF_LfzR6n'),
      folderItem('Đề 5', '1lJ1_LstQTklsHQKn1LzMAS-eEmnaZOpy'),
      folderItem('Đề 6', '1PT2aIMzJSL9y8TK18J8Xng2eO6XdBxex'),
      folderItem('Đề 7', '1p8Bs5HWR3kkqJ15edP2Cl8G6Unh4hz7y'),
      folderItem('Đề 8', '1Het0tHZi8CEtPxKnuDedGJKql1NjZHHq'),
      folderItem('Đề 9', '18Iibw3bC0dOkfE-VmBTHB-ccCBocRsq7'),
      folderItem('Đề 10', '1vK9g6sUi33QwhG8HFKrQiuIRWumQN37T'),
    ],
  },
  {
    level: 'HSK 6',
    folderId: '1paZblMfnvLEiKeNk70vD3rTlVs5PTHrW',
    folderUrl: 'https://drive.google.com/drive/folders/1paZblMfnvLEiKeNk70vD3rTlVs5PTHrW',
    exams: [
      folderItem('Đề 1', '1dazMj9tu2UIVh2DEdNlEfzcH-_smVdSN'),
      folderItem('Đề 2', '1IjfXH4LIZfcD_f0rRacumUA65m56mAS6'),
      folderItem('Đề 3', '1AobyXZyzcKWEgYmKZHwMsX8Wm3ZHiKHb'),
      folderItem('Đề 4', '15Qxpfn9brFGi7RRobf93llUfY8D9-oMu'),
      folderItem('Đề 5', '1tqjZkYxfEciyhDFuHYsMZKdgapEe17Mc'),
      folderItem('Đề 6', '1AR8OuTUiADLPdCsit2kYBnJ_qyJ_4BVp'),
      folderItem('Đề 7', '1pVfSw7kRXHSN-2lBqwMDN3CPnkNK8LRt'),
      folderItem('Đề 8', '1PL1Rz6j7qri9l3zHR_-a4eVdcw2AZrbc'),
      folderItem('Đề 9', '1gdDtOJgRH6iTdMSTeBESCfOZ0HFyet34'),
      folderItem('Đề 10', '1jubzl5YUOKklyLMNy-yhFEKzCE32A-8P'),
      folderItem('Đề 11', '1ZA4HVCZDxyCqkQkfJb-XHWcrR6Y-aGdT'),
    ],
  },
];

export interface DriveTextbookResource {
  folderId: string;
  folderUrl: string;
  items: DriveLinkItem[];
}

export const DRIVE_TEXTBOOKS: Partial<Record<TextbookId, DriveTextbookResource>> = {
  'hsk-standard-course': {
    folderId: '1UsDqt8etTOSqKlNgosoqZPtHvzclRQ3y',
    folderUrl: 'https://drive.google.com/drive/folders/1UsDqt8etTOSqKlNgosoqZPtHvzclRQ3y',
    items: [
      folderItem('HSK Standard Course 5A Textbook', '1LXgszBzNUiXCUvjjg4L53ZlvZeAm9aKB'),
      folderItem('Bài tập & Đáp án', '1Uc2oYEz_Kl5lifaVCwPJCkLXjNuh8oqF'),
    ],
  },
  'tieng-trung-thuong-mai': {
    folderId: '1hYt9h-eblOhDCgnyALmGNZUsylSfFg_i',
    folderUrl: 'https://drive.google.com/drive/folders/1hYt9h-eblOhDCgnyALmGNZUsylSfFg_i',
    items: [
      folderItem('New Silk Road Business Chinese', '1MSDA6_SwD-y0CfkDFyPKkvT9C8ymhZhN'),
      folderItem('Tiếng Trung giao tiếp Thương Mại', '1RbuZuqzvOe-m9jUzULsnnCj2lH9kMVVR'),
      folderItem('Tiếng Trung thương mại theo cấp độ', '1R33k6Fpyfz--X5ZKU8jRTzOyk5TYi5a_'),
    ],
  },
  '301-cau-dam-thoai': {
    folderId: '1FJAAQGFfKhPv6QmY22V3ipQcFOeBiAxM',
    folderUrl: 'https://drive.google.com/drive/folders/1FJAAQGFfKhPv6QmY22V3ipQcFOeBiAxM',
    items: [
      fileItem('Sách 301 Câu đàm thoại tiếng Hoa (.rar)', '1w-hd3uJgEjHbePd8nPR5pbNZVlqFq3jR'),
      fileItem('Audio 301 Câu Đàm Thoại Tiếng Hoa (.zip)', '1oTBfHGzBv_fA1f1petDaot7o4zytIhz4'),
    ],
  },
};
