# Code Citations

## License: unknown
https://github.com/andreypudov/andreypudov.github.com/tree/58bbf1b1d033a5bc982a958a9300440a950df20c/src/components/utils/ScrollToTop.tsx

```
";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
```


## License: MIT
https://github.com/rocpoc/perfectdark909/tree/70ae1b896bb3177ea03cd1639e6606872ad6539a/src/components/Scroll.tsx

```
-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
```


## License: unknown
https://github.com/Nazaruk-D/CarShop/tree/e773a0f106a026e43dce7dd559735b24d5fc8254/src/common/components/ScrollToTop/ScrollToTop.tsx

```
useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
```

