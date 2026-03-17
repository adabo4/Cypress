
let number
let count = 0

class SubPage {
  assertProduct(data) {
    cy.get('.product-h h2').each(el => {
      data.forEach(product => {
        if (el.text().includes(product.Name)) {
          cy.wrap(el).parent().find('.price > span').should('contain', product.Price)

        }

      })

    })


  }

  buyandAssertProduct(labels) {

    cy.get('.product-h h2').then(product => {
      number = product.length
      if (count < number) {

        cy.wrap(product).eq(count).click()
        cy.get('.summary h1').then(h1 => {
          labels.forEach(label => {
            if (h1.text().includes(label.Name)) {
              cy.wrap(h1).should('contain', label.Name)
              cy.get('.summary p.price > span').should('contain', label.Price)

            }

          })

        })

        cy.get('button[name="add-to-cart"]').click()


        cy.go('back')
        cy.go('back')
        count += 1
        this.buyandAssertProduct(labels)
      } else {

        count = 0
        return
      }

    })
  }


  assertCartItems(dataCart) {
    cy.get('.w-cart-link').click()
    cy.get('.product-name').then(product => {

      number = product.length
      if (count < number) {
        dataCart.forEach(polozka => {
          if (product.text().includes(polozka.Name)) {
            cy.wrap(product).should('contain', polozka.Name)
            cy.get('.product-price').should('contain', polozka.Price)
            cy.get('input[type="number"]').then(quantity => {
              cy.wrap(quantity).invoke('val').then(hodnota => {

                cy.wrap(quantity).should('have.value', hodnota)
                cy.get('.product-subtotal').then(medzisucet => {
                  cy.wrap(medzisucet).should('contain', polozka.Price * hodnota)

                })

              })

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

  changeCartItems() {

    cy.get('input[type="number"]').each(element => {
      cy.wrap(element).clear().type('2')
    })
    cy.get('button[name="update_cart"]').click().wait(200)
  }

  pickOneItem() {
    cy.get('.add_to_cart_button').eq(1).click({ force: true })

  }

  buyProductFromAlcohol(premennakategoria, labels) {

    cy.get('.level_1 >li > a').contains(premennakategoria).click()

    cy.get('ul > li > a > h2').then(subCategory => {
      number = subCategory.length
      if (count < number) {

        cy.wrap(subCategory).eq(count).click()
        cy.get('.product-h h2').then(product => {
          cy.wrap(product).eq(0).click()
          cy.get('.summary h1').then(h1 => {
            labels.forEach(label => {
              if (h1.text().includes(label.Name)) {
                cy.wrap(h1).should('contain', label.Name)
                cy.get('.summary p.price > span').should('contain', label.Price)
              }
            })
          })
          cy.get('button[name="add-to-cart"]').click()

          cy.go('back')
          count += 1
          this.buyProductFromAlcohol(premennakategoria, labels)
        })
      } else {
        count = 0
        return
      }
    })
  }

  buyProductFromPochutiny(premennakategoria, labels) {

    cy.get('.level_1 >li > a').contains(premennakategoria).click()
    cy.get('.product-h h2').then(product => {
      cy.wrap(product).eq(0).click()
      cy.get('.summary h1').then(h1 => {
        labels.forEach(label => {
          if (h1.text().includes(label.Name)) {
            cy.wrap(h1).should('contain', label.Name)
            cy.get('.summary p.price > span').should('contain', label.Price)
          }
        })
      })
      cy.get('button[name="add-to-cart"]').click()

      cy.go('back')
      count += 1
    })
  }
}

export default SubPage