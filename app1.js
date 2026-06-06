const products = [
    { name: "Audi Q8", image: "https://s7.auto.drom.ru/photo/v2/Dy7PJNGe7Rk0DzVidUKDX0zlnRAS0bwelRwgdG-SI2ekomqw1MSV8BVTJlZfWFwIB25WStQU8VaktOB5/gen1200.jpg", price: "6 750 000 ₽" },
    { name: "BMW X7", image: "https://s7.auto.drom.ru/photo/v2/H8zya7UpK3kgPvMyz7po3zaMfAikjXdPX5d6altG044DJnQUcXMU2PtKzCgVipCwS2SbbFHPqQQHgz2h/gen1200.jpg", price: "16 700 000 ₽" },
    { name: "Toyota Land Cruiser Prado", image: "https://s7.auto.drom.ru/photo/v2/l1X3_qgbUSmZx34mxs30OFQGZxQWDAFnrpSMhQH5wu6YvnQATT4eiT2cmFZhRX-sTz9SIemRLctx5eMM/gen1200.jpg", price: "3 560 000 ₽" },
    { name: "Kia Carnival", image: "https://s7.auto.drom.ru/photo/v2/NT0aw3dt-b-iRZNFbspl2413FhVGyafREQw2O6rHij0yLiXC8mycMcnrgh7KJ91unFBsI8OE7_dNXCPY/gen1200.jpg", price: "2 750 000 ₽" },
    { name: "Volkswagen Tiguan", image: "https://s7.auto.drom.ru/photo/v2/qsRy_ajEG-nCANM3a2LtwZEFR5NXv4ZwyK06q5p9TfgRP7npRJFxqnpfOPbgyPez5UxbWmeJO6HHiurd/gen1200.jpg", price: "3 200 000 ₽" },
    { name: "Mitsubishi ASX", image: "https://s7.auto.drom.ru/photo/v2/Ek8zS50aCsgxkyQ7cKKWRF3R9TAL_8k60fY73qzXxn6E3SYhuvaZrg3ASlOceSUWPFKQbfH_JCMoSj6P/gen1200.jpg", price: "1 049 000 ₽" },
    { name: "Mercedes-Benz E-Class", image: "https://s7.auto.drom.ru/photo/v2/x7w6YMsrWYdRsPxz67e5Jn19ViFCr9Efw5RKWn6MjdDxmWy7jxYujbzn-ORMF0Lb9vzBC0GzyiMfcl68/gen1200.jpg", price: "5 090 000 ₽" },
    { name: "Bentley Continental GT", image: "https://s7.auto.drom.ru/photo/v2/GBTFgGG0VCZuFkvXXu9NBFChjNdhIhJclBxobVRuUK6LBOUm39lqm8XYlL4i8Y8QJCH2eto5rgaM8Y5C/gen1200.jpg", price: "4 090 000 ₽" },
    { name: "BMW 5-Series", image: "https://s7.auto.drom.ru/photo/v2/rlA4Z8ME82iJiIuMUr2lC_AVEP4CZU4VyBCHA7Xfm-ch66N6bK2WsO5ehWtRMB4KqCbPXMU4ZMfxWLyQ/gen1200.jpg", price: "4 880 000 ₽" },
    { name: "BMW X2", image: "https://s7.auto.drom.ru/photo/v2/6lzyqS3HAqp1-o55Zs3GOiT8anDvGB7Lqvruy6VXI3K4Y0Q4zIH76HoiAZr0PNsilateDkDDZZMEyh2S/gen1200.jpg", price: "5 690 000 ₽" },
    { name: "BMW X6", image: "https://s7.auto.drom.ru/photo/v2/cQ7H01dD4dkXFhNXJyttwQuZoxA42CK4GsGOkN5Zv1i1R3J040LXuaiSTLtZGEUONpOu25nxZaj8lvmb/gen1200.jpg", price: "10 200 000 ₽" },
    { name: "BMW 4-Series", image: "https://s7.auto.drom.ru/photo/v2/fd8QE1OQjr6JTP5xgReJWM741FwCqGezEChKIzogPSS2l6JSLpm-Ijv6P7mNPjSdltnKuNPGEliNlpQ6/gen1200.jpg", price: "4 490 000 ₽" },
    { name: "BMW 5-Series", image: "https://s7.auto.drom.ru/photo/v2/dDcmps5G3wfuViLGniIeIxaZKHYU1Fassv8P1O-KwfXI2ixT-ZIJ7rhGNC46HfcpFf8jeaz8GXMlif76/gen1200.jpg", price: "5 100 000 ₽" },
    { name: "BMW 4-Series", image: "https://s7.auto.drom.ru/photo/v2/Nw0IqDdQFQ3tE7DfcEG0LstfaXFlkd2WL9SQk8z-kiwAjVr_ACfU8IOjZizlqlj_38BBvHgk7HCd4APt/gen1200.jpg", price: "7 500 000 ₽" },
    { name: "BMW 3-Series", image: "https://s7.auto.drom.ru/photo/v2/n6Jv5Lr9F5XoNzvsJMjJWKBWlveasYfPHFKo0OePfaoSkB3YIZdkWOluw11cULum5I5bpk2CQgBMAaeI/gen1200.jpg", price: "5 100 000 ₽" },
    { name: "BMW XM", image: "https://s7.auto.drom.ru/photo/v2/seivPXXjzK4fCYyjW8bYS4v4nl_kwg3dk9xEgPuFFp0BRZ6ZRBvrTlPWyrW1ckStBz45Xb5lQGhiLEN9/gen1200.jpg", price: "16 900 000 ₽" },
    { name: "Nissan 370Z", image: "https://s7.auto.drom.ru/photo/v2/8dsbFqf_EgeStz9E5RiOsou2-GFdsYPZhS_sUqtaXCbJ_g2Gurc9__ZfoTGFm_K8aVkVHzgDK-K3d9iB/gen1200.jpg", price: "3 500 000 ₽" },
    { name: "Nissan 370Z", image: "https://s7.auto.drom.ru/photo/v2/ioJ5edQOFsVJq7Wjh1waJfeb1g1TmbfWXnpwbY3jl0Vn0PAPO5dQUu9w4Vt9Q5OsX7xsAToacp2Jjime/gen1200.jpg", price: "4 900 000 ₽" }
  ];
  
  const cardContainer = document.querySelector("#cardContainer");
  const searchInput = document.querySelector("#searchInput");
  
  function renderCards(items) {
    cardContainer.innerHTML = "";
    items.forEach(product => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.price}</p>
      `;
      cardContainer.appendChild(card);
    });
  }
  
  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm)
    );
    renderCards(filtered);
  });
  
  // Первоначальный рендер всех карточек
  renderCards(products);
  