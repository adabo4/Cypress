class HomePage {
    acceptCookies(){
      cy.setCookie('agy','accepted')
      cy.setCookie('viewed_cookie_policy' , 'yes').reload()


    }

    navigateToCategory(nameOfCategory){
       cy.get('.level_1 >li > a').contains(nameOfCategory).click()

    }

    navigateToSubCategory(nameOfSubCategory){
      cy.get('ul > li > a > h2').contains(nameOfSubCategory).click()

    }

}

export default HomePage