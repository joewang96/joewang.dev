import React from 'react';
import { CopySimpleIcon } from '@phosphor-icons/react';
import BaseButton from './BaseButton';

class EmailButton extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showCopied: false,
    };
  }

  handleClick = () => {
    this.setState({ showCopied: true });
    navigator.clipboard.writeText('joe.wang96@gmail.com');
    setTimeout(() => this.setState({ showCopied: false }), 4000);
  };

  render() {
    const { showCopied } = this.state;
    const { children, ...rest } = this.props;

    return (
      <BaseButton {...rest} icon={CopySimpleIcon} onClick={this.handleClick}>
        {showCopied ? 'Copied!' : children}
      </BaseButton>
    );
  }
}

export default EmailButton;
