import Card from "../components/Card.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import PopupWithImage from "../components/PopupWithImage.js";
import PopupWithForm from "../components/PopupWithForm.js";
import UserInfo from "../components/UserInfo.js";
import {
  initialCards,
  validationConfig,
  selectors,
} from "../utils/constants.js";

// Buttons that open the popups
const editProfileButton = document.querySelector(".profile__edit-button");
const addCardButton = document.querySelector(".profile__add-button");

// Forms and profile inputs
const profileForm = document.querySelector("#edit-profile-form");
const cardForm = document.querySelector("#new-card-form");
const profileNameInput = profileForm.querySelector(".popup__input_type_name");
const profileJobInput = profileForm.querySelector(
  ".popup__input_type_description",
);

// One validator for each form
const profileFormValidator = new FormValidator(validationConfig, profileForm);
profileFormValidator.setEventListeners();

const cardFormValidator = new FormValidator(validationConfig, cardForm);
cardFormValidator.setEventListeners();

// User info on the page
const userInfo = new UserInfo({
  nameSelector: selectors.profileName,
  jobSelector: selectors.profileJob,
});

// Image popup
const imagePopup = new PopupWithImage(selectors.imagePopup);
imagePopup.setEventListeners();

// Create a card element (used for initial and new cards)
function createCard(data) {
  const card = new Card(data, selectors.cardTemplate, (name, link) => {
    imagePopup.open(name, link);
  });
  return card.generateCard();
}

// Section that renders the cards
const cardsSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      cardsSection.addItem(createCard(item));
    },
  },
  selectors.cardsList,
);
cardsSection.renderItems();

// Profile popup: update the user info on submit
const profilePopup = new PopupWithForm(selectors.profilePopup, (inputValues) => {
  userInfo.setUserInfo({
    name: inputValues.name,
    job: inputValues.description,
  });
  profilePopup.close();
});
profilePopup.setEventListeners();

// New card popup: add the card on submit
const cardPopup = new PopupWithForm(selectors.cardPopup, (inputValues) => {
  cardsSection.addItem(
    createCard({ name: inputValues["place-name"], link: inputValues.link }),
  );
  cardPopup.close();
});
cardPopup.setEventListeners();

// Open the profile popup with the current user info
editProfileButton.addEventListener("click", () => {
  const { name, job } = userInfo.getUserInfo();
  profileNameInput.value = name;
  profileJobInput.value = job;
  profileFormValidator.resetValidation();
  profilePopup.open();
});

// Open the new card popup with a clean form
addCardButton.addEventListener("click", () => {
  cardFormValidator.resetValidation();
  cardPopup.open();
});
