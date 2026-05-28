export const apiURL = 'http://localhost:8000/api/';
// token(): ប្រើសម្រាប់យក token របស់ user/admin ពី localStorage ដើម្បីប្រើ authenticate ពេល request ទៅ API (ជាធម្មតា ដាក់លើ request header)។
export const token = () => {
   const userInfo = localStorage.getItem('adminInfo');
   const data = JSON.parse(userInfo);
   return data.token;
}
export const Usertoken = () => {
   const userInfo = localStorage.getItem('userInfo');
   const data = JSON.parse(userInfo);
   return data.token;
}