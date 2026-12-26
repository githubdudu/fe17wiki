import csv
import xml.etree.ElementTree as ET


def load_csv(csv_path):
  with open(csv_path, newline="", encoding="utf-8-sig") as f:
    return [(row["key"], row["text"]) for row in csv.DictReader(f)]

def read_xml(xml_path):
  """Load every item Param from the アイテム sheet in XML order."""

  keys = []
  tree = ET.parse(xml_path)
  item_sheet = next(
    (sheet for sheet in tree.getroot().findall("Sheet")
     if sheet.get("Name") == "アイテム"),
    None,
  )
  if item_sheet is None:
    raise ValueError('Could not find the XML sheet named "アイテム"')

  expected_count = int(item_sheet.get("Count", 0))
  data = item_sheet.find("Data")
  if data is None:
    raise ValueError('The "アイテム" sheet does not contain a Data section')

  params = data.findall("Param")

  assert len(params) == expected_count, "Mismatch between expected and actual item params"
  print(f"Expected item params: {expected_count}")
  print(f"Read Total item params: {len(params)}")

  return params

def main():
  """Write localized item names/help and all remaining item attributes to CSV."""
  en_dict = dict(load_csv("scripts/Item_dump_en.csv"))
  cn_dict = dict(load_csv("scripts/Item_dump_cn.csv"))
  xml_dump = read_xml("scripts/Item_dump.xml")
  assert len(xml_dump) > 0, "XML keys should not be empty"

  attribute_columns = [
    name for name in xml_dump[0].attrib
    if name not in {"Out", "Iid", "Name", "Help"}
  ]
  fieldnames = ["key", "cn_name", "en_name", "help", *attribute_columns]

  write_count = 0
  with open("scripts/items.csv", "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    for param in xml_dump:
      key = param.get("Name", "")
      help_key = param.get("Help", "")
      row = {
        "key": key,
        "en_name": en_dict.get(key, ""),
        "cn_name": cn_dict.get(key, "").replace("[", "").replace("]", ""),
        "help": cn_dict.get(help_key, ""),
      }
      row.update({
        name: param.get(name, "")
        for name in attribute_columns
      })
      writer.writerow(row)
      write_count += 1
  print(f"Written total item rows: {write_count}")

if __name__ == '__main__':
    main()