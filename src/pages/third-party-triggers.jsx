import React from 'react';

import Layout from '../components/Layout';
import SEO from '../components/Seo';

import P from '../elements/P';
import CaseStudyBody from '../components/case-study/CaseStudyBody';
import CaseStudySection from '../components/case-study/CaseStudySection';
import CaseStudyImage from '../components/case-study/CaseStudyImage';
import TldrBanner from '../components/case-study/TldrBanner';
import { PATHS } from '../tokens';
import { PROJECTS } from '../projects';

import heroImg from '../images/triggers/TriggerHero.png';

import triggerAppCatalog from '../images/triggers/trigger-app-catalog.png';
import triggerPreAuth from '../images/triggers/trigger-oauth-config.png';
import triggerOauth from '../images/triggers/trigger-oauth-modal.png';
import sheetSelect from '../images/triggers/googlesheet-spreadsheet-select.png';
import sheetModal from '../images/triggers/googlesheet-spreadsheet-modal.png';
import triggerConfigured from '../images/triggers/googlesheets-configured.png';
import sheetManage1 from '../images/triggers/googlesheets-managedata-1.png';
import sheetManage2 from '../images/triggers/googlesheets-managedata-2.png';
import sheetManage3 from '../images/triggers/googlesheets-managedata-3.png';
import sheetManage4 from '../images/triggers/googlesheets-managedata-4.png';
import triggerSpecSheet from '../images/triggers/AccountConnect_SpecSheet.png';
import triggerApiKey from '../images/triggers/AppTrigger_API_Key_2.png';

const ThirdPartyTriggerPage = () => (
  <Layout>
    <SEO title={PROJECTS[2].title} />
    <CaseStudyBody
      title={PROJECTS[2].title}
      role="Lead product designer"
      timeframe="January 2026 - April 2026"
      tags="Interaction design, platform design, systems thinking, app integrations"
      image={heroImg}
      imageAlt="Google Sheets chosen from a list of connected apps, a Google sign-in window, and a workflow that starts when a Google Sheet row is added or updated"
      bannerSlot={
        <TldrBanner>
          <P>
            I led design for third-party triggers in HubSpot, which let
            customers start a workflow from an event in another app. I designed
            how customers find an app, connect an account, and choose which of
            its data to use in their workflow.
          </P>
          <P as="div">
            <ul>
              <li>
                <strong>120+ third-party apps</strong> supporting workflow
                triggers
              </li>
              <li>
                <strong>~10% of all workflows</strong> created in our new
                builder using third-party triggers
              </li>
            </ul>
          </P>
        </TldrBanner>
      }
      nextPath={PATHS.ACTION_BUILDER}
    >
      <CaseStudySection title="Background">
        <P>
          In 2026, HubSpot’s Automation Product Group was building a new agentic
          workflow builder. The goal was to let customers automate any business
          process, whether their data lived in HubSpot or somewhere else.
        </P>

        <P>
          That meant expanding our catalog of triggers, the events that start a
          workflow, to include third-party sources. I worked with the Automation
          team to design how these triggers would fit into our platform, and how
          to make connecting an app fast and simple.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Problem">
        <P>
          Until then, Workflows was built around data inside HubSpot. It worked
          well for triggers like form submissions or CRM property updates, which
          all relate to a central HubSpot object. But we knew many customers
          also had data in other apps, and they often had to use other
          automation tools to fill the gap.
        </P>

        <P>I set out to solve two problems:</P>

        <P as="div">
          <ol>
            <li>
              <strong>Supporting data from outside HubSpot.</strong> We needed a
              system for third-party triggers that worked with our automation
              tools without being tied to HubSpot’s data model.
            </li>
            <li>
              <strong>Modernizing how accounts connect.</strong> I wanted to
              remove friction from authentication and make it easier to switch
              which account a trigger uses.
            </li>
          </ol>
        </P>
      </CaseStudySection>

      <CaseStudySection title="In-context discovery">
        <P>
          HubSpot’s App Marketplace shows every available integration, whether
          or not it works with workflows. I wanted customers to see the relevant
          apps while choosing a trigger, including ones they hadn’t installed
          yet, so they could discover new options without leaving the workflow.
        </P>

        <P>
          I gave apps their own tab in the trigger panel, with two sections:{' '}
          <strong>Connected apps</strong>, for quick access to what customers
          already use, and <strong>All apps</strong>, listing every app with
          workflow triggers.
        </P>

        <CaseStudyImage
          src={triggerAppCatalog}
          alt="“Choose trigger” panel open to the Apps tab, with Google Sheets under “Connected apps” and Slack, Shopify, Asana, and Mailchimp under “All apps”"
        />

        <P>
          Trigger search also includes apps the customer hasn’t installed, so
          they no longer need to browse for them in a different part of the
          product.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Quick and easy authentication">
        <P>
          Once a customer picks a trigger, they need to connect an account.
          HubSpot manages connected apps in a separate part of the product, and
          customers typically had to install an integration there before they
          could use it in a workflow. That pulled them away from their task. It
          also made it hard to even plan a workflow without the admin access to
          install integrations, which I saw was fairly common.
        </P>

        <P>
          I made the connected account just another field in the trigger setup.
          Customers can always see which account is in use, and can choose a
          different one for each workflow.
        </P>

        <CaseStudyImage
          src={triggerPreAuth}
          alt="Google Sheets trigger setup with a “Connected account” field that has no accounts available and a link to connect one"
        />

        <P>
          They also sign in without leaving the workflow, using OAuth for most
          integrations.
        </P>

        <CaseStudyImage
          src={triggerOauth}
          alt="Google sign-in window open over the workflow editor while the “Connected account” field shows that it’s connecting"
        />

        <P>
          Not everyone has permission to connect new accounts, so I mapped out
          the states the field needed to handle. For example, a user might be
          able to choose an existing account but not add a new one, or might
          have no accounts available and need to ask an admin to connect one.
        </P>

        <CaseStudyImage
          src={triggerSpecSheet}
          alt="Component spec for the connected account field, showing its states with and without accounts available, including connecting, errors, and missing permissions"
        />

        <P>
          Some apps use API or other access keys instead of OAuth. To keep the
          platform extensible, I designed components for these too. They use the
          same connected account field, but open a HubSpot modal where the user
          enters a key, which is encrypted and stored on our servers.
        </P>

        <CaseStudyImage
          src={triggerApiKey}
          alt="HubSpot modal for connecting an Anthropic account, with an API key field and instructions for finding the key"
        />
      </CaseStudySection>

      <CaseStudySection title="Designing for dynamic data structures">
        <P>
          Apps like Google Sheets and Airtable posed an interesting problem.
          Most workflow triggers have a predefined data structure, but a
          spreadsheet doesn’t. What the user selects during setup determines
          what data is available later in the workflow, and that can change
          whenever the sheet is edited.
        </P>

        <CaseStudyImage
          src={sheetSelect}
          alt="Google Sheets trigger setup with an account connected and no spreadsheet selected yet"
        />

        <P>
          I started with the app’s own file picker for choosing the spreadsheet.
          It mirrors how files are organized in the user’s account, which makes
          the right one easier to find.
        </P>

        <CaseStudyImage
          src={sheetModal}
          alt="Google’s file picker open over the workflow editor, showing a grid of spreadsheets to choose from"
        />

        <P>
          From there, I used progressive disclosure to show each remaining
          choice only when it was needed. For Google Sheets, that means choosing
          the specific sheet, then the row that contains the column headers.
        </P>

        <CaseStudyImage
          src={triggerConfigured}
          alt="Completed Google Sheets trigger setup, with the spreadsheet, sheet, and column header row all selected"
        />
      </CaseStudySection>

      <CaseStudySection title="Managing spreadsheet data over time">
        <P>
          We tested these designs with customers in an alpha before the wider
          public beta. That surfaced something I hadn’t caught: what should
          happen when someone adds a column to the spreadsheet?
        </P>

        <P>
          At that point, a new column immediately updated the trigger’s data and
          could start the workflow. This kept everything up to date, but it also
          meant users were silently opted in to changes from columns that didn’t
          exist when they set up the trigger.
        </P>

        <P>
          I designed a way for users to manage which data their trigger
          includes.
        </P>

        <CaseStudyImage
          src={sheetManage1}
          alt="Google Sheets trigger setup with a new “Manage trigger data” link below the column header row"
        />

        <P>
          They choose which columns to include, and decide when to refresh and
          pull in new ones. Asking for that extra step was reasonable, because
          using a new column would already mean coming back to edit the
          workflow.
        </P>

        <CaseStudyImage
          src={sheetManage2}
          alt="“Manage trigger data” modal with checkboxes for choosing columns, a link to refresh them, and a preview of the spreadsheet with all four columns included"
        />

        <P>
          As they change their selection, a live preview shows exactly what data
          they’ll have in the workflow.
        </P>

        <CaseStudyImage
          src={sheetManage3}
          alt="“Manage trigger data” modal with the City column unchecked and the preview loading"
        />

        <CaseStudyImage
          src={sheetManage4}
          alt="“Manage trigger data” modal with the preview updated to show only the three columns still selected"
        />
      </CaseStudySection>

      <CaseStudySection title="Impact">
        <P>
          After the public beta launched in July 2026,{' '}
          <strong>~10% of all workflows created in the new builder</strong> used
          third-party triggers. With <strong>120+ apps</strong> supported,
          customers could automate many more of their processes within HubSpot
          instead of turning to other tools.
        </P>

        <P>
          I left HubSpot before I could gather more quantitative data. My next
          step would have been to compare the median time to set up a
          third-party trigger with our other triggers, find the steps where
          users struggled, and improve those first.
        </P>
      </CaseStudySection>
    </CaseStudyBody>
  </Layout>
);

export default ThirdPartyTriggerPage;
