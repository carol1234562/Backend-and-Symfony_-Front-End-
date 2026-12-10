export class Nurse {
  constructor(
    public id: number = 0,
    public name: string = '',
    public last_name: string = '',
    public national_id: string = '',
    public license_number: string = '',
    public specialty: string = '',
    public shift: string = '',
    public email: string = '',
    public password: string = '',
    public image: string = 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png'
  ) {}
}