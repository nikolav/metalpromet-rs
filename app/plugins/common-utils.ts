import chunk from "lodash/chunk";
import clamp from "lodash/clamp";
import each from "lodash/each";
import every from "lodash/every";
import filter from "lodash/filter";
import find from "lodash/find";
import first from "lodash/first";
import get from "lodash/get";
import hasPath from "lodash/has";
import isEmpty from "lodash/isEmpty";
import isFunction from "lodash/isFunction";
import isString from "lodash/isString";
import keys from "lodash/keys";
import last from "lodash/last";
import noop from "lodash/noop";
import omit from "lodash/omit";
import once from "lodash/once";
import pick from "lodash/pick";
import reduce from "lodash/reduce";
import sample from "lodash/sample";
import set from "lodash/set";
import shuffle from "lodash/shuffle";
import size from "lodash/size";
import some from "lodash/some";
import sortBy from "lodash/sortBy";
import transform from "lodash/transform";
import trim from "lodash/trim";
import trimEnd from "lodash/trimEnd";
import uniq from "lodash/uniq";
import unset from "lodash/unset";
import values from "lodash/values";

import { v4 as uuid } from "uuid";
import { nanoid } from "nanoid";

import { onDebug } from "~/utils/on-debug";
import { hasOwn } from "~/utils/core-has-own";
import { to$ } from "~/utils/to-obs";
import { resolved } from "~/utils/resolved";
import { error$$ } from "~/utils/error-obs";
import { value$$ } from "~/utils/to-value-obs";
import { deepmerge } from "~/utils/deepmerge";
import { StatusResult } from "~/utils/status-result";
import { parseShell } from "~/utils/parse-shell";
import { configItem } from "~/utils/config-item";
import { normalizedIndex } from "~/utils/normalized-index";
import { isNumeric } from "~/utils/is-numeric";
import { isPresent } from "~/utils/is-present";
import { isOdd } from "~/utils/is-odd";
import { parseBoolean } from "~/utils/parse-boolean";

//
export default defineNuxtPlugin({
  name: "utils",
  enforce: "pre",
  setup: () => {
    return {
      provide: {
        // prepends '$' to export names
        //   foo => $foo
        $: {
          // lodash
          sortBy,
          size,
          filter,
          chunk,
          clamp,
          each,
          every,
          find,
          first,
          get,
          hasPath,
          isEmpty,
          isFunction,
          isString,
          keys,
          last,
          noop,
          omit,
          once,
          pick,
          reduce,
          sample,
          set,
          shuffle,
          some,
          transform,
          trim,
          trimEnd,
          uniq,
          unset,
          values,
          // local
          isOdd,
          isPresent,
          isNumeric,
          normalizedIndex,
          config: configItem,
          parseShell,
          res: StatusResult.init.bind(StatusResult),
          deepmerge,
          value$$,
          error$$,
          to$,
          resolved,
          onDebug,
          hasOwn,
          // core, misc.
          Math,
          copy: Object.assign.bind(Object),
          cloned: structuredClone.bind(null),
          // 3rd party
          nanoid,
          uuid,
          parseBoolean,
        },
      },
    };
  },
});
