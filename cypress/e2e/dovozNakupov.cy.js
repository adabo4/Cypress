/// <reference types="cypress" />

import HomePage from "../P.O.M/homePage";
import SubPage from "../P.O.M/SubPage";
import Checkout from "../P.O.M/Checkout";


describe('Buy every product from one category', function () {
    let dataNealko
    let dataCart
    let Pivo
    let OrderDetails


    before('setupData', function () {

        cy.fixture('dataPivo').then(data => {

            Pivo = data
        })

        cy.fixture('Nealko').then(data => {

            dataNealko = data
        })

        
        cy.fixture('Cart').then(data => {
            dataCart = data

        })


        cy.fixture('OrderDetail').then(data => {
            OrderDetails = data

        })

    })


    it('Category: Alkohol, Nealko', function () {
        cy.viewport(1400, 1000)
        const homePage = new HomePage()
        const subPage = new SubPage()
        const checkout = new Checkout()
        

        cy.visit('www.dovoznakupov.sk')
        homePage.acceptCookies()
        homePage.navigateToCategory('Nealko')
        homePage.navigateToSubCategory('Sladené nápoje')
        subPage.buyandAssertProduct(dataNealko)
        homePage.navigateToCategory('Pivo')
        homePage.navigateToSubCategory('Pivo 12')
        subPage.buyandAssertProduct(Pivo)
        

        subPage.assertCartItems(dataCart)
        subPage.changeCartItems()
        subPage.assertCartItems(dataCart)
        checkout.proceedToCheckout(OrderDetails)




    })
})



describe('Buy one item from every category', function () {
    let dataVino
    let Pivo
    let Gin
    let dataNealko
    let dataPochutiny
    let OrderDetails
    let dataCart

    before('setupData', function () {

        cy.fixture('Gin').then(data => {

            Gin = data
        })

        cy.fixture('Vino').then(data => {

            dataVino = data
        })

        cy.fixture('dataPivo').then(data => {

            Pivo = data
        })

        cy.fixture('Nealko').then(data => {

            dataNealko = data
        })

        cy.fixture('Pochutiny').then(data => {

            dataPochutiny = data
        })

        cy.fixture('OrderDetail').then(data => {

            OrderDetails = data
        })

        cy.fixture('Cart').then(data => {
            dataCart = data

        })

    })




    it('Category: Alkohol, Vino, Pivo, Nealko, Pochutiny ', function () {
        cy.viewport(1400, 1000)
        const homePage = new HomePage()
        const subPage = new SubPage()
        const checkout = new Checkout()
        cy.visit('www.dovoznakupov.sk')
        homePage.acceptCookies()
        homePage.navigateToCategory('Alkohol')
        homePage.navigateToSubCategory('Gin')
        subPage.assertProduct(Gin)
        subPage.pickOneItem()

        homePage.navigateToCategory('Víno')
        homePage.navigateToSubCategory('Červené víno')
        subPage.assertProduct(dataVino)
        subPage.pickOneItem()


        homePage.navigateToCategory('Pivo')
        homePage.navigateToSubCategory('Pivo 12')
        subPage.assertProduct(Pivo)
        subPage.pickOneItem()

        homePage.navigateToCategory('Nealko')
        homePage.navigateToSubCategory('Sladené nápoje')
        subPage.assertProduct(dataNealko)
        subPage.pickOneItem()

        homePage.navigateToCategory('Pochutiny')
        subPage.assertProduct(dataPochutiny)
        subPage.pickOneItem()

        subPage.assertCartItems(dataCart)
        checkout.proceedToCheckout(OrderDetails)
        checkout.assertItemsSummary(dataCart)
    })




})



describe('Buy one item from every subcategory', function () {
    let dataVino
    let Pivo
    let dataAlkohol
    let dataNealko
    let dataPochutiny
    let OrderDetails
    let dataCart

    before('setupData', function () {

        cy.fixture('Alkohol').then(data => {

            dataAlkohol = data
        })

        cy.fixture('Vino').then(data => {

            dataVino = data
        })

        cy.fixture('dataPivo').then(data => {

            Pivo = data
        })

        cy.fixture('Nealko').then(data => {

            dataNealko = data
        })

        cy.fixture('Pochutiny').then(data => {

            dataPochutiny = data
        })

        cy.fixture('OrderDetail').then(data => {

            OrderDetails = data
        })

        cy.fixture('Cart').then(data => {
            dataCart = data

        })

    })


    it('Category: Alkohol, Vino, Pivo, Nealko, Pochutiny', function () {
        cy.viewport(1400, 1000)
        const homePage = new HomePage()
        const subPage = new SubPage()
        const checkout = new Checkout()
        cy.visit('www.dovoznakupov.sk')
        homePage.acceptCookies()
        subPage.buyProductFromAlcohol('Alkohol', dataAlkohol)
        subPage.buyProductFromAlcohol('Víno', dataVino)
        subPage.buyProductFromAlcohol('Pivo', Pivo)
        subPage.buyProductFromAlcohol('Nealko', dataNealko)
        subPage.buyProductFromPochutiny('Pochutiny', dataPochutiny)
        subPage.assertCartItems(dataCart)
        checkout.proceedToCheckout(OrderDetails)
        checkout.assertItemsSummary(dataCart)
    })




})






