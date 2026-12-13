import { useNavigate } from "react-router-dom";
import UserData from "../UserData/UserData";
import { use, useContext, useEffect, useState } from "react";
import { UserContext } from "../../App";
import { getUserDataFromLocalStorage, getUserFromId, getUsersFromLocalStorage, saveUserDataToLocalStorage, sortUsersAlphabetically } from "../functions/functions";
import { useTranslation } from "react-i18next";
import foodData from '../../assets/foodDB.json';
import FoodTable from "./FoodTable";
import FoodTableSearch from "./FoodTableSearch";
import FoodTableFavourites from "./FoodTableFavourites";
import FoodTableFiltering from "./FoodTableFiltering";

export default function FoodTableContainer() {
    const foodList = foodData;
    const { userData, setUserData } = useContext(UserContext);
    const selectedUser = getUserFromId(userData);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [filteredFood, setFilteredFood] = useState(foodList);
    const [searchedFood, setSearchedFood] = useState(foodList);
    const [favouriteFoods, setFavouriteFoods] = useState(foodList);
    const [showFavourites, setShowFavourites] = useState(false);

    const handleFavoritesChange = (updatedFavorites) => {
        setFavouriteFoods(
            showFavourites
                ? Object.fromEntries(
                    Object.entries(foodList).filter(([foodName]) => updatedFavorites.includes(foodName))
                )
                : foodList
        );
    };

    const handleUserSelection = () => {
        navigate('/selectUser');
    };

    Object.entries(foodList).forEach(([foodName, foodInfo]) => {
        foodList[foodName]["Name"] = t(`foodDB.product.${foodName}`);
    }
    );

    return (
        <div>
            <h2>{t("foodTable.title")}</h2>
            <p>{t("foodTable.description")}</p>
            {selectedUser ? (
                <p>{t("usersList.selectedUser", { name: selectedUser.name })}</p>
            ) : (
                <p>{t("usersList.noUserSelected")}</p>
            )}

            <FoodTableSearch foodList={favouriteFoods} onSearchedFoodChange={setSearchedFood} />
            <FoodTableFiltering foodList={searchedFood} onFilteredFoodChange={setFilteredFood} />
            <FoodTableFavourites foodList={foodList} showFavourites={showFavourites} setShowFavourites={setShowFavourites} onFavouriteFoodChange={setFavouriteFoods} />
            <FoodTable foodList={filteredFood} onFilteredFoodChange={setFilteredFood} onFavoritesChange={handleFavoritesChange} showFavourites={showFavourites} />
        </div>
        
    );
}