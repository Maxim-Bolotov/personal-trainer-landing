import styles from './Button.module.css';

type ButtonProps = {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
} & (
  | ({ as: 'a' } & React.ComponentPropsWithoutRef<'a'>)
  | ({ as?: 'button' } & React.ComponentPropsWithoutRef<'button'>)
);

function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');
  if (props.as === 'a') {
    const { as: Tag, ...rest } = props;
    return <Tag className={classes} {...rest} />;
  }
  const { as: Tag = 'button', ...rest } = props;
  return <Tag className={classes} {...rest} />;
}

export default Button;
