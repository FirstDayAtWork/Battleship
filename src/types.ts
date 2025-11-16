export type RegReq = {
  type: 'reg';
  data: {
    name: string;
    password: string;
  };
  id: number;
};

export type RegRes = {
  type: 'reg';
  data: RegData;
  id: 0;
};

export type RegData = {
  name: string;
  index: number | string;
  error: boolean;
  errorText: string;
};
