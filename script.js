const userImage = document.getElementById("userImage");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const fetchBtn = document.getElementById("fetchUser");

async function fetchRandomUser() {
    try {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        const user = data.results[0];

        userImage.src = user.picture.large;
        userName.innerText = `${user.name.first} ${user.name.last}`;
        userEmail.innerText = user.email;
    }catch (error){
        console.error("Error fetching user:", error);
    };

}

fetchBtn.addEventListener("click",fetchRandomUser);

// Load one user by default
fetchRandomUser();