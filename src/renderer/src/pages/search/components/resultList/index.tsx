import classNames from 'classnames'
import style from './style.module.scss'
import { useSelect } from './useSelect'

const ResultList = () => {
  const { currentId, list, clickItem } = useSelect()

  return (
    <div id="_list">
      {list.map((item, index) => {
        return (
          <div
            ref={(el) => (item.el = el)}
            className={classNames(['py-3', 'px-1', 'border-b-2'], {
              [style.active]: item.id === currentId
            })}
            key={item.id}
            onClick={() => clickItem(index)}
          >
            {item.title}
          </div>
        )
      })}
    </div>
  )
}
export default ResultList
