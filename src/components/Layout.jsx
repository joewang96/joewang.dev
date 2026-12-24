import React from 'react';
import styled from 'styled-components';

import './layout.css';
import Header from './Header';
import Footer from './Footer';
import { SIZES } from '../tokens';

const Main = styled.main``;

const Content = styled.div`
  opacity: ${({ $mounted }) => ($mounted ? 1 : 0)};
  transition: 500ms opacity ease-in-out;
  padding: 0 40px;
  max-width: ${SIZES.MAX_WIDTH};
  margin: 0 auto;

  @media (max-width: ${SIZES.BREAK_SM}) {
    padding: 0 32px;
  }

  @media (max-width: ${SIZES.BREAK_XS}) {
    padding: 0 24px;
  }
`;

class Layout extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mounted: false,
    };
  }

  componentDidMount() {
    setTimeout(() => this.setState({ mounted: true }));
  }

  render() {
    const { children } = this.props;
    const { mounted } = this.state;
    return (
      <>
        <Header />
        <Content $mounted={mounted}>
          <Main>{children}</Main>
          <Footer />
        </Content>
      </>
    );
  }
}

export default Layout;
