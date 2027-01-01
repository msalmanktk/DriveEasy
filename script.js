const API_URL = "http://localhost:5000/api/cars";

const carGrid = document.getElementById("carGrid");

// GET - Fetch all cars from backend
async function getCars() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Unable to fetch cars from server.");
    }

    const data = await response.json();

    displayCars(data.cars);
  } catch (error) {
    console.error("Error fetching cars:", error);

    carGrid.innerHTML = `
      <p class="car-message">
        Sorry, cars could not be loaded.
        Please make sure the backend server is running.
      </p>
    `;
  }
}

// Display cars on website
function displayCars(cars) {
  carGrid.innerHTML = "";

  if (!cars || cars.length === 0) {
    carGrid.innerHTML = `
      <p class="car-message">
        No cars available right now.
      </p>
    `;
    return;
  }

  cars.forEach((car) => {
    const carCard = document.createElement("article");
    carCard.className = "car-card";

    // Car Image
    const carImage = document.createElement("div");
    carImage.className = "car-image";

    const image = document.createElement("img");
    image.src = car.image_url;
    image.alt = car.name;
    image.loading = "lazy";

    carImage.appendChild(image);

    // Car Information
    const carInfo = document.createElement("div");
    carInfo.className = "car-info";

    const carName = document.createElement("h3");
    carName.textContent = car.name;

    const description = document.createElement("p");
    description.textContent = car.description;

    // Price and Details
    const carBottom = document.createElement("div");
    carBottom.className = "car-bottom";

    const price = document.createElement("span");
    price.className = "price";

    price.textContent = `Rs. ${Number(car.price_per_day).toLocaleString("en-PK")} `;

    const perDay = document.createElement("small");
    perDay.textContent = "/ day";

    price.appendChild(perDay);

    const detailsLink = document.createElement("a");
    detailsLink.href = "#contact";
    detailsLink.className = "card-btn";
    detailsLink.textContent = "Details";

    // Append elements
    carBottom.append(price, detailsLink);

    carInfo.append(carName, description, carBottom);

    carCard.append(carImage, carInfo);

    carGrid.appendChild(carCard);
  });
}

// Call function
getCars();
