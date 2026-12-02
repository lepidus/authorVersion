describe('Author Version - Submit new version', function () {
    beforeEach(function () {
        // Drop any session left by a request still running when the previous test ended
        cy.logout();
    });

    let firstVersionJustification = 'created to test';
    let secondVersionJustification = 'created to test the plugin';
    let finalVersionJustification = 'Version was created to test the Author Version plugin. '.repeat(10).trim();

    it('Submit new version to moderators', function () {
        cy.login('zwoods', null, 'publicknowledge');
        cy.get('#archive-button').click();
        cy.contains('View Woods').click({force: true});
        cy.get('button:contains("Submit New Version")').click();

        cy.get('h2:contains("Submit New Version")');
        cy.get('label:contains("Justification")');
        cy.contains('Inform moderators and readers of the justification for creating this version. This justification will be made public on the preprint page.');
        cy.get('input[name="versionJustification"]').clear().type(firstVersionJustification, {delay: 0});
        cy.get('form button:contains("Submit")').click();

        cy.waitJQuery();
        cy.get('button:contains("Version justification")').click();
        cy.get('input[name="versionJustification"]').should('have.value', firstVersionJustification);
    });
    it('Moderator views version justification on workflow', function () {
        cy.login('dbarnes', null, 'publicknowledge');
        cy.get('#newVersion-button').click();
        cy.contains('View Woods').click({force: true});
        cy.get('#publication-button').click();
        cy.get('button:contains("Version justification")').click();
        cy.get('input[name="versionJustification"]').should('have.value', firstVersionJustification);
    });
    it('Author edits version justification on workflow', function () {
        cy.login('zwoods', null, 'publicknowledge');
        cy.get('#archive-button').click();
        cy.contains('View Woods').click({force: true});
        cy.get('button:contains("Version justification")').click();
        cy.get('input[name="versionJustification"]').should('have.value', firstVersionJustification);

        cy.get('.pkpWorkflow__versionJustificationForm .pkpFormFieldLabel__required').should('exist');
        cy.get('input[name="versionJustification"]').clear();
        cy.get('.pkpWorkflow__versionJustificationForm button:contains("Save")').click();
        cy.get('.pkpWorkflow__versionJustificationForm').should('contain', 'This field is required.');

        // Blank text passes the browser check and must come back as a field error from the API
        cy.get('input[name="versionJustification"]').type('   ', {delay: 0});
        cy.get('.pkpWorkflow__versionJustificationForm').should('not.contain', 'This field is required.');
        cy.get('.pkpWorkflow__versionJustificationForm button:contains("Save")').click();
        cy.get('.pkpWorkflow__versionJustificationForm').should('contain', 'This field is required.');

        cy.get('input[name="versionJustification"]').clear().type(secondVersionJustification, {delay: 0});
        cy.get('.pkpWorkflow__versionJustificationForm button:contains("Save")').click();
    });
    it('Moderator edits version justification on workflow', function () {
        cy.login('dbarnes', null, 'publicknowledge');
        cy.get('#newVersion-button').click();
        cy.contains('View Woods').click({force: true});
        cy.get('#publication-button').click();
        cy.get('button:contains("Version justification")').click();
        cy.get('input[name="versionJustification"]').should('have.value', secondVersionJustification);

        cy.get('input[name="versionJustification"]').clear().type(finalVersionJustification, {delay: 0});
        cy.get('.pkpWorkflow__versionJustificationForm button:contains("Save")').click();
    });
    it('After posting new version - Cant edit justification; Justification shown in landing page', function () {
        cy.login('dbarnes', null, 'publicknowledge');
        cy.get('#newVersion-button').click();
        cy.contains('View Woods').click({force: true});
        
        cy.get('#publication-button').click();
        cy.get('.pkpHeader .pkpHeader__actions button:contains("Post")').click();
        cy.get('.pkp_modal_panel button:contains("Post")').click();
        cy.reload();

        cy.get('button:contains("Version justification")').click();
        cy.get('input[name="versionJustification"]').should('not.exist');
        cy.contains(finalVersionJustification);

        cy.get('.pkpHeader__actions a:contains("View")').click();
        cy.get('h2:contains("Version justification")');
        cy.contains(finalVersionJustification);
        cy.get('.main_entry .item.versionJustification')
            .should('contain', finalVersionJustification)
            .next()
            .should('have.class', 'authors');
        cy.get('.entry_details .item.versionJustification').should('not.exist');
        cy.get('.versionJustification__text').should('have.class', 'is-collapsed');
        cy.get('.versionJustification__toggle')
            .should('be.visible')
            .and('have.attr', 'aria-expanded', 'false')
            .and('contain', 'Show more')
            .click();
        cy.get('.versionJustification__text').should('not.have.class', 'is-collapsed');
        cy.get('.versionJustification__toggle')
            .should('have.attr', 'aria-expanded', 'true')
            .and('contain', 'Show less')
            .click();
        cy.get('.versionJustification__text').should('have.class', 'is-collapsed');
    });
    it('Checks if version submission works if performed just after version creation', function () {
        cy.login('zwoods', null, 'publicknowledge');
        cy.get('#archive-button').click();
        cy.contains('View Woods').click({force: true});
        cy.get('button:contains("Create New Version")').click();
        cy.waitJQuery();

        cy.get('button:contains("Submit New Version")').click();
        cy.get('input[name="versionJustification"]').clear().type(finalVersionJustification, {delay: 0});
        cy.get('form button:contains("Submit")').click();
        
        cy.waitJQuery();
        cy.get('button:contains("Version justification")').click();
        cy.get('input[name="versionJustification"]').should('have.value', finalVersionJustification);
    });
});