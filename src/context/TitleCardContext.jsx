import React, {  createContext, useContext } from "react";

const TitleCardsContext = createContext()

export const TitleCardsProvider = ({ children }) => {
    const cardsData = [
        { title: 'Blockbuster Movies', category: "top_rated" },
        { title: 'Only on Netflix', category: "popular"},
        { title: 'Upcoming', category: "upcoming" },
        { title: 'Top Pics for You', category: "now_playing" }

    ]

    return(
        <TitleCardsContext.Provider value={{cardsData}}>
            {children}
        </TitleCardsContext.Provider>
    )
}

export const useTitleCardsContext = () => {
    const context = useContext(TitleCardsContext);
    if (!context) {
        throw new Error("useTitleCardContext must be used within a TitleCardProvider");
    }
    return context
}