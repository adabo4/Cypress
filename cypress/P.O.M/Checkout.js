let number 
let count = 0 

class Checkout {

    proceedToCheckout(OrderDetails) {
        cy.get('.wc-proceed-to-checkout').click()
        cy.get('input[name="billing_first_name"]').type(OrderDetails.Name).then(name => {
            expect(name).to.have.value(OrderDetails.Name)

        })
        cy.get('input[name="billing_last_name"]').type(OrderDetails.LastName).then(name => {
            expect(name).to.have.value(OrderDetails.LastName)
        })
        cy.get('#billing_address_1').type(OrderDetails.Address).then(name => {
            expect(name).to.have.value(OrderDetails.Address)
        })

        cy.get('#billing_postcode').type(OrderDetails.Postcode).then(name => {
            expect(name).to.have.value(OrderDetails.Postcode)
        })

        cy.get('#billing_city').type(OrderDetails.City).then(name => {
            expect(name).to.have.value(OrderDetails.City)
        })

        cy.get('#billing_phone').type(OrderDetails.PhoneNumber).then(name => {
            expect(name).to.have.value(OrderDetails.PhoneNumber)
        })

        cy.get('#billing_email').type(OrderDetails.Email).then(name => {
            expect(name).to.have.value(OrderDetails.Email)
        })
        cy.get('#order_comments').type(OrderDetails.Comments).then(name => {
            expect(name).to.have.value(OrderDetails.Comments)
        })

        cy.get('#terms').check().then(checkedBox => {
            expect(checkedBox).to.be.checked

        })
        cy.get('#place_order').click()
    }

    assertItemsSummary(dataCart) {

        cy.get('.product-name').then(product => {
            number = product.length
            if (count < number) {

                dataCart.forEach(polozka => {
                    if (product.text().includes(polozka.Name)) {
                        cy.wrap(product).should('contain', polozka.Name)
                        cy.get('.woocommerce-Price-amount.amount').should('contain', polozka.Price)

                        cy.get('.product-quantity').then(quantity => {
                            cy.wrap(quantity).should('contain', '1')
                        })

                        count += 1
                    } else {
                        count = 0
                        return
                    }

                })

            }

        })

    }
}

export default Checkout