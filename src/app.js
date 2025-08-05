import getData from "./lib/service.js";

getData(1)
  .then((data) => {
    console.log("Kullanıcı ve post verisi:");
    console.log(data);
  })
  .catch((err) => {
    console.error("Hata:", err.message);
  });
