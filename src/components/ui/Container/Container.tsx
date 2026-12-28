import styles from './Container.module.css';

type ContainerProps = React.HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'section' | 'main' | 'article' | 'header' | 'footer' | 'nav';
};

function Container({ as: Tag = 'div', className, children, ...rest }: ContainerProps) {
  const classes = [styles.container, className].filter(Boolean).join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}

export default Container;
