/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 26.0, "minX": 0.0, "maxY": 835.0, "series": [{"data": [[0.0, 26.0], [0.1, 39.0], [0.2, 45.0], [0.3, 53.0], [0.4, 60.0], [0.5, 64.0], [0.6, 68.0], [0.7, 72.0], [0.8, 77.0], [0.9, 80.0], [1.0, 84.0], [1.1, 88.0], [1.2, 91.0], [1.3, 95.0], [1.4, 99.0], [1.5, 103.0], [1.6, 107.0], [1.7, 112.0], [1.8, 116.0], [1.9, 121.0], [2.0, 126.0], [2.1, 134.0], [2.2, 139.0], [2.3, 146.0], [2.4, 149.0], [2.5, 154.0], [2.6, 158.0], [2.7, 161.0], [2.8, 163.0], [2.9, 165.0], [3.0, 167.0], [3.1, 170.0], [3.2, 172.0], [3.3, 174.0], [3.4, 176.0], [3.5, 177.0], [3.6, 179.0], [3.7, 179.0], [3.8, 180.0], [3.9, 181.0], [4.0, 183.0], [4.1, 183.0], [4.2, 184.0], [4.3, 186.0], [4.4, 187.0], [4.5, 188.0], [4.6, 190.0], [4.7, 191.0], [4.8, 192.0], [4.9, 193.0], [5.0, 193.0], [5.1, 194.0], [5.2, 194.0], [5.3, 195.0], [5.4, 196.0], [5.5, 196.0], [5.6, 197.0], [5.7, 197.0], [5.8, 198.0], [5.9, 198.0], [6.0, 199.0], [6.1, 199.0], [6.2, 200.0], [6.3, 200.0], [6.4, 200.0], [6.5, 201.0], [6.6, 201.0], [6.7, 201.0], [6.8, 202.0], [6.9, 202.0], [7.0, 203.0], [7.1, 203.0], [7.2, 203.0], [7.3, 203.0], [7.4, 204.0], [7.5, 204.0], [7.6, 204.0], [7.7, 205.0], [7.8, 205.0], [7.9, 205.0], [8.0, 206.0], [8.1, 206.0], [8.2, 206.0], [8.3, 207.0], [8.4, 207.0], [8.5, 207.0], [8.6, 208.0], [8.7, 208.0], [8.8, 208.0], [8.9, 208.0], [9.0, 209.0], [9.1, 209.0], [9.2, 209.0], [9.3, 210.0], [9.4, 210.0], [9.5, 210.0], [9.6, 210.0], [9.7, 210.0], [9.8, 211.0], [9.9, 211.0], [10.0, 211.0], [10.1, 212.0], [10.2, 212.0], [10.3, 212.0], [10.4, 212.0], [10.5, 213.0], [10.6, 213.0], [10.7, 213.0], [10.8, 213.0], [10.9, 214.0], [11.0, 214.0], [11.1, 214.0], [11.2, 214.0], [11.3, 214.0], [11.4, 215.0], [11.5, 215.0], [11.6, 215.0], [11.7, 215.0], [11.8, 216.0], [11.9, 216.0], [12.0, 216.0], [12.1, 216.0], [12.2, 216.0], [12.3, 217.0], [12.4, 217.0], [12.5, 217.0], [12.6, 217.0], [12.7, 218.0], [12.8, 218.0], [12.9, 218.0], [13.0, 218.0], [13.1, 219.0], [13.2, 219.0], [13.3, 219.0], [13.4, 219.0], [13.5, 219.0], [13.6, 220.0], [13.7, 220.0], [13.8, 220.0], [13.9, 220.0], [14.0, 221.0], [14.1, 221.0], [14.2, 221.0], [14.3, 221.0], [14.4, 221.0], [14.5, 222.0], [14.6, 222.0], [14.7, 222.0], [14.8, 222.0], [14.9, 222.0], [15.0, 223.0], [15.1, 223.0], [15.2, 223.0], [15.3, 223.0], [15.4, 224.0], [15.5, 224.0], [15.6, 224.0], [15.7, 224.0], [15.8, 225.0], [15.9, 225.0], [16.0, 225.0], [16.1, 225.0], [16.2, 225.0], [16.3, 226.0], [16.4, 226.0], [16.5, 226.0], [16.6, 226.0], [16.7, 226.0], [16.8, 227.0], [16.9, 227.0], [17.0, 227.0], [17.1, 227.0], [17.2, 227.0], [17.3, 227.0], [17.4, 228.0], [17.5, 228.0], [17.6, 228.0], [17.7, 228.0], [17.8, 228.0], [17.9, 229.0], [18.0, 229.0], [18.1, 229.0], [18.2, 229.0], [18.3, 229.0], [18.4, 230.0], [18.5, 230.0], [18.6, 230.0], [18.7, 230.0], [18.8, 230.0], [18.9, 231.0], [19.0, 231.0], [19.1, 231.0], [19.2, 231.0], [19.3, 231.0], [19.4, 232.0], [19.5, 232.0], [19.6, 232.0], [19.7, 232.0], [19.8, 233.0], [19.9, 233.0], [20.0, 233.0], [20.1, 233.0], [20.2, 233.0], [20.3, 234.0], [20.4, 234.0], [20.5, 234.0], [20.6, 234.0], [20.7, 234.0], [20.8, 235.0], [20.9, 235.0], [21.0, 235.0], [21.1, 235.0], [21.2, 235.0], [21.3, 236.0], [21.4, 236.0], [21.5, 236.0], [21.6, 236.0], [21.7, 237.0], [21.8, 237.0], [21.9, 237.0], [22.0, 237.0], [22.1, 237.0], [22.2, 238.0], [22.3, 238.0], [22.4, 238.0], [22.5, 238.0], [22.6, 238.0], [22.7, 239.0], [22.8, 239.0], [22.9, 239.0], [23.0, 239.0], [23.1, 239.0], [23.2, 240.0], [23.3, 240.0], [23.4, 240.0], [23.5, 241.0], [23.6, 241.0], [23.7, 241.0], [23.8, 241.0], [23.9, 241.0], [24.0, 242.0], [24.1, 242.0], [24.2, 242.0], [24.3, 242.0], [24.4, 243.0], [24.5, 243.0], [24.6, 243.0], [24.7, 244.0], [24.8, 244.0], [24.9, 244.0], [25.0, 244.0], [25.1, 244.0], [25.2, 245.0], [25.3, 245.0], [25.4, 245.0], [25.5, 245.0], [25.6, 245.0], [25.7, 246.0], [25.8, 246.0], [25.9, 246.0], [26.0, 246.0], [26.1, 246.0], [26.2, 247.0], [26.3, 247.0], [26.4, 247.0], [26.5, 247.0], [26.6, 248.0], [26.7, 248.0], [26.8, 248.0], [26.9, 248.0], [27.0, 249.0], [27.1, 249.0], [27.2, 249.0], [27.3, 249.0], [27.4, 250.0], [27.5, 250.0], [27.6, 250.0], [27.7, 250.0], [27.8, 250.0], [27.9, 251.0], [28.0, 251.0], [28.1, 251.0], [28.2, 251.0], [28.3, 252.0], [28.4, 252.0], [28.5, 252.0], [28.6, 252.0], [28.7, 252.0], [28.8, 253.0], [28.9, 253.0], [29.0, 253.0], [29.1, 253.0], [29.2, 253.0], [29.3, 254.0], [29.4, 254.0], [29.5, 254.0], [29.6, 254.0], [29.7, 254.0], [29.8, 255.0], [29.9, 255.0], [30.0, 255.0], [30.1, 255.0], [30.2, 256.0], [30.3, 256.0], [30.4, 256.0], [30.5, 256.0], [30.6, 256.0], [30.7, 257.0], [30.8, 257.0], [30.9, 257.0], [31.0, 257.0], [31.1, 257.0], [31.2, 258.0], [31.3, 258.0], [31.4, 258.0], [31.5, 258.0], [31.6, 258.0], [31.7, 259.0], [31.8, 259.0], [31.9, 259.0], [32.0, 259.0], [32.1, 259.0], [32.2, 259.0], [32.3, 260.0], [32.4, 260.0], [32.5, 260.0], [32.6, 260.0], [32.7, 260.0], [32.8, 261.0], [32.9, 261.0], [33.0, 261.0], [33.1, 261.0], [33.2, 261.0], [33.3, 262.0], [33.4, 262.0], [33.5, 262.0], [33.6, 262.0], [33.7, 262.0], [33.8, 262.0], [33.9, 262.0], [34.0, 263.0], [34.1, 263.0], [34.2, 263.0], [34.3, 263.0], [34.4, 263.0], [34.5, 263.0], [34.6, 264.0], [34.7, 264.0], [34.8, 264.0], [34.9, 264.0], [35.0, 264.0], [35.1, 265.0], [35.2, 265.0], [35.3, 265.0], [35.4, 265.0], [35.5, 265.0], [35.6, 265.0], [35.7, 265.0], [35.8, 266.0], [35.9, 266.0], [36.0, 266.0], [36.1, 266.0], [36.2, 266.0], [36.3, 266.0], [36.4, 267.0], [36.5, 267.0], [36.6, 267.0], [36.7, 267.0], [36.8, 267.0], [36.9, 268.0], [37.0, 268.0], [37.1, 268.0], [37.2, 268.0], [37.3, 268.0], [37.4, 269.0], [37.5, 269.0], [37.6, 269.0], [37.7, 269.0], [37.8, 269.0], [37.9, 269.0], [38.0, 270.0], [38.1, 270.0], [38.2, 270.0], [38.3, 270.0], [38.4, 271.0], [38.5, 271.0], [38.6, 271.0], [38.7, 271.0], [38.8, 272.0], [38.9, 272.0], [39.0, 272.0], [39.1, 272.0], [39.2, 272.0], [39.3, 273.0], [39.4, 273.0], [39.5, 273.0], [39.6, 273.0], [39.7, 274.0], [39.8, 274.0], [39.9, 274.0], [40.0, 274.0], [40.1, 274.0], [40.2, 274.0], [40.3, 275.0], [40.4, 275.0], [40.5, 275.0], [40.6, 275.0], [40.7, 275.0], [40.8, 276.0], [40.9, 276.0], [41.0, 276.0], [41.1, 276.0], [41.2, 276.0], [41.3, 277.0], [41.4, 277.0], [41.5, 277.0], [41.6, 277.0], [41.7, 277.0], [41.8, 278.0], [41.9, 278.0], [42.0, 278.0], [42.1, 278.0], [42.2, 278.0], [42.3, 279.0], [42.4, 279.0], [42.5, 279.0], [42.6, 279.0], [42.7, 279.0], [42.8, 280.0], [42.9, 280.0], [43.0, 280.0], [43.1, 280.0], [43.2, 281.0], [43.3, 281.0], [43.4, 281.0], [43.5, 281.0], [43.6, 282.0], [43.7, 282.0], [43.8, 282.0], [43.9, 282.0], [44.0, 283.0], [44.1, 283.0], [44.2, 283.0], [44.3, 284.0], [44.4, 284.0], [44.5, 284.0], [44.6, 284.0], [44.7, 285.0], [44.8, 285.0], [44.9, 285.0], [45.0, 285.0], [45.1, 285.0], [45.2, 286.0], [45.3, 286.0], [45.4, 286.0], [45.5, 287.0], [45.6, 287.0], [45.7, 287.0], [45.8, 288.0], [45.9, 288.0], [46.0, 288.0], [46.1, 288.0], [46.2, 289.0], [46.3, 289.0], [46.4, 289.0], [46.5, 289.0], [46.6, 290.0], [46.7, 290.0], [46.8, 290.0], [46.9, 291.0], [47.0, 291.0], [47.1, 291.0], [47.2, 292.0], [47.3, 292.0], [47.4, 292.0], [47.5, 293.0], [47.6, 293.0], [47.7, 294.0], [47.8, 294.0], [47.9, 294.0], [48.0, 295.0], [48.1, 295.0], [48.2, 295.0], [48.3, 296.0], [48.4, 296.0], [48.5, 297.0], [48.6, 297.0], [48.7, 298.0], [48.8, 298.0], [48.9, 299.0], [49.0, 299.0], [49.1, 300.0], [49.2, 300.0], [49.3, 301.0], [49.4, 301.0], [49.5, 302.0], [49.6, 302.0], [49.7, 302.0], [49.8, 303.0], [49.9, 304.0], [50.0, 304.0], [50.1, 305.0], [50.2, 305.0], [50.3, 306.0], [50.4, 306.0], [50.5, 306.0], [50.6, 307.0], [50.7, 307.0], [50.8, 308.0], [50.9, 308.0], [51.0, 309.0], [51.1, 309.0], [51.2, 309.0], [51.3, 310.0], [51.4, 310.0], [51.5, 311.0], [51.6, 311.0], [51.7, 311.0], [51.8, 312.0], [51.9, 312.0], [52.0, 312.0], [52.1, 313.0], [52.2, 313.0], [52.3, 313.0], [52.4, 314.0], [52.5, 314.0], [52.6, 314.0], [52.7, 315.0], [52.8, 315.0], [52.9, 316.0], [53.0, 316.0], [53.1, 316.0], [53.2, 316.0], [53.3, 317.0], [53.4, 317.0], [53.5, 318.0], [53.6, 318.0], [53.7, 318.0], [53.8, 319.0], [53.9, 319.0], [54.0, 319.0], [54.1, 320.0], [54.2, 320.0], [54.3, 321.0], [54.4, 321.0], [54.5, 322.0], [54.6, 322.0], [54.7, 323.0], [54.8, 323.0], [54.9, 324.0], [55.0, 324.0], [55.1, 325.0], [55.2, 325.0], [55.3, 326.0], [55.4, 326.0], [55.5, 326.0], [55.6, 327.0], [55.7, 327.0], [55.8, 328.0], [55.9, 328.0], [56.0, 329.0], [56.1, 329.0], [56.2, 329.0], [56.3, 330.0], [56.4, 330.0], [56.5, 330.0], [56.6, 331.0], [56.7, 331.0], [56.8, 332.0], [56.9, 332.0], [57.0, 333.0], [57.1, 333.0], [57.2, 334.0], [57.3, 334.0], [57.4, 334.0], [57.5, 335.0], [57.6, 335.0], [57.7, 336.0], [57.8, 337.0], [57.9, 337.0], [58.0, 338.0], [58.1, 338.0], [58.2, 338.0], [58.3, 339.0], [58.4, 339.0], [58.5, 340.0], [58.6, 340.0], [58.7, 341.0], [58.8, 341.0], [58.9, 342.0], [59.0, 342.0], [59.1, 343.0], [59.2, 343.0], [59.3, 344.0], [59.4, 344.0], [59.5, 344.0], [59.6, 345.0], [59.7, 345.0], [59.8, 346.0], [59.9, 346.0], [60.0, 347.0], [60.1, 347.0], [60.2, 348.0], [60.3, 348.0], [60.4, 349.0], [60.5, 349.0], [60.6, 349.0], [60.7, 350.0], [60.8, 350.0], [60.9, 351.0], [61.0, 351.0], [61.1, 351.0], [61.2, 352.0], [61.3, 352.0], [61.4, 353.0], [61.5, 353.0], [61.6, 354.0], [61.7, 354.0], [61.8, 354.0], [61.9, 355.0], [62.0, 356.0], [62.1, 356.0], [62.2, 357.0], [62.3, 357.0], [62.4, 357.0], [62.5, 358.0], [62.6, 358.0], [62.7, 359.0], [62.8, 359.0], [62.9, 360.0], [63.0, 360.0], [63.1, 361.0], [63.2, 361.0], [63.3, 362.0], [63.4, 362.0], [63.5, 363.0], [63.6, 363.0], [63.7, 364.0], [63.8, 364.0], [63.9, 364.0], [64.0, 365.0], [64.1, 365.0], [64.2, 366.0], [64.3, 366.0], [64.4, 366.0], [64.5, 367.0], [64.6, 367.0], [64.7, 368.0], [64.8, 368.0], [64.9, 369.0], [65.0, 369.0], [65.1, 370.0], [65.2, 370.0], [65.3, 371.0], [65.4, 371.0], [65.5, 372.0], [65.6, 372.0], [65.7, 373.0], [65.8, 374.0], [65.9, 374.0], [66.0, 374.0], [66.1, 375.0], [66.2, 375.0], [66.3, 376.0], [66.4, 376.0], [66.5, 377.0], [66.6, 377.0], [66.7, 378.0], [66.8, 378.0], [66.9, 379.0], [67.0, 380.0], [67.1, 380.0], [67.2, 381.0], [67.3, 381.0], [67.4, 382.0], [67.5, 382.0], [67.6, 383.0], [67.7, 383.0], [67.8, 384.0], [67.9, 385.0], [68.0, 386.0], [68.1, 387.0], [68.2, 387.0], [68.3, 387.0], [68.4, 388.0], [68.5, 389.0], [68.6, 390.0], [68.7, 390.0], [68.8, 391.0], [68.9, 392.0], [69.0, 392.0], [69.1, 393.0], [69.2, 393.0], [69.3, 393.0], [69.4, 394.0], [69.5, 394.0], [69.6, 395.0], [69.7, 395.0], [69.8, 396.0], [69.9, 396.0], [70.0, 397.0], [70.1, 398.0], [70.2, 398.0], [70.3, 399.0], [70.4, 400.0], [70.5, 400.0], [70.6, 401.0], [70.7, 402.0], [70.8, 402.0], [70.9, 403.0], [71.0, 403.0], [71.1, 403.0], [71.2, 404.0], [71.3, 404.0], [71.4, 405.0], [71.5, 406.0], [71.6, 406.0], [71.7, 407.0], [71.8, 408.0], [71.9, 408.0], [72.0, 409.0], [72.1, 410.0], [72.2, 411.0], [72.3, 411.0], [72.4, 412.0], [72.5, 413.0], [72.6, 414.0], [72.7, 414.0], [72.8, 415.0], [72.9, 416.0], [73.0, 416.0], [73.1, 417.0], [73.2, 418.0], [73.3, 419.0], [73.4, 420.0], [73.5, 420.0], [73.6, 421.0], [73.7, 422.0], [73.8, 423.0], [73.9, 424.0], [74.0, 424.0], [74.1, 425.0], [74.2, 426.0], [74.3, 427.0], [74.4, 427.0], [74.5, 428.0], [74.6, 428.0], [74.7, 429.0], [74.8, 430.0], [74.9, 431.0], [75.0, 432.0], [75.1, 433.0], [75.2, 434.0], [75.3, 434.0], [75.4, 435.0], [75.5, 435.0], [75.6, 436.0], [75.7, 437.0], [75.8, 437.0], [75.9, 438.0], [76.0, 439.0], [76.1, 439.0], [76.2, 439.0], [76.3, 440.0], [76.4, 441.0], [76.5, 442.0], [76.6, 442.0], [76.7, 442.0], [76.8, 443.0], [76.9, 444.0], [77.0, 445.0], [77.1, 446.0], [77.2, 447.0], [77.3, 447.0], [77.4, 448.0], [77.5, 448.0], [77.6, 449.0], [77.7, 450.0], [77.8, 450.0], [77.9, 451.0], [78.0, 452.0], [78.1, 452.0], [78.2, 453.0], [78.3, 454.0], [78.4, 455.0], [78.5, 456.0], [78.6, 456.0], [78.7, 457.0], [78.8, 457.0], [78.9, 458.0], [79.0, 459.0], [79.1, 459.0], [79.2, 460.0], [79.3, 461.0], [79.4, 462.0], [79.5, 463.0], [79.6, 463.0], [79.7, 464.0], [79.8, 465.0], [79.9, 465.0], [80.0, 466.0], [80.1, 467.0], [80.2, 468.0], [80.3, 469.0], [80.4, 469.0], [80.5, 470.0], [80.6, 471.0], [80.7, 471.0], [80.8, 472.0], [80.9, 472.0], [81.0, 473.0], [81.1, 474.0], [81.2, 475.0], [81.3, 475.0], [81.4, 476.0], [81.5, 476.0], [81.6, 477.0], [81.7, 478.0], [81.8, 478.0], [81.9, 479.0], [82.0, 480.0], [82.1, 480.0], [82.2, 481.0], [82.3, 481.0], [82.4, 482.0], [82.5, 482.0], [82.6, 482.0], [82.7, 483.0], [82.8, 483.0], [82.9, 484.0], [83.0, 484.0], [83.1, 485.0], [83.2, 485.0], [83.3, 485.0], [83.4, 486.0], [83.5, 486.0], [83.6, 486.0], [83.7, 487.0], [83.8, 487.0], [83.9, 488.0], [84.0, 488.0], [84.1, 488.0], [84.2, 489.0], [84.3, 489.0], [84.4, 490.0], [84.5, 490.0], [84.6, 490.0], [84.7, 491.0], [84.8, 491.0], [84.9, 492.0], [85.0, 492.0], [85.1, 493.0], [85.2, 493.0], [85.3, 494.0], [85.4, 494.0], [85.5, 495.0], [85.6, 495.0], [85.7, 496.0], [85.8, 496.0], [85.9, 497.0], [86.0, 497.0], [86.1, 498.0], [86.2, 498.0], [86.3, 499.0], [86.4, 499.0], [86.5, 500.0], [86.6, 500.0], [86.7, 500.0], [86.8, 501.0], [86.9, 501.0], [87.0, 502.0], [87.1, 502.0], [87.2, 503.0], [87.3, 503.0], [87.4, 504.0], [87.5, 505.0], [87.6, 506.0], [87.7, 507.0], [87.8, 507.0], [87.9, 508.0], [88.0, 509.0], [88.1, 510.0], [88.2, 510.0], [88.3, 511.0], [88.4, 511.0], [88.5, 512.0], [88.6, 513.0], [88.7, 514.0], [88.8, 515.0], [88.9, 515.0], [89.0, 516.0], [89.1, 517.0], [89.2, 517.0], [89.3, 518.0], [89.4, 519.0], [89.5, 519.0], [89.6, 520.0], [89.7, 521.0], [89.8, 522.0], [89.9, 523.0], [90.0, 523.0], [90.1, 524.0], [90.2, 525.0], [90.3, 526.0], [90.4, 527.0], [90.5, 528.0], [90.6, 529.0], [90.7, 530.0], [90.8, 531.0], [90.9, 533.0], [91.0, 534.0], [91.1, 535.0], [91.2, 536.0], [91.3, 537.0], [91.4, 537.0], [91.5, 538.0], [91.6, 539.0], [91.7, 540.0], [91.8, 541.0], [91.9, 541.0], [92.0, 542.0], [92.1, 543.0], [92.2, 544.0], [92.3, 544.0], [92.4, 545.0], [92.5, 546.0], [92.6, 547.0], [92.7, 548.0], [92.8, 550.0], [92.9, 551.0], [93.0, 553.0], [93.1, 554.0], [93.2, 555.0], [93.3, 556.0], [93.4, 558.0], [93.5, 559.0], [93.6, 560.0], [93.7, 561.0], [93.8, 562.0], [93.9, 563.0], [94.0, 564.0], [94.1, 565.0], [94.2, 566.0], [94.3, 567.0], [94.4, 568.0], [94.5, 569.0], [94.6, 570.0], [94.7, 571.0], [94.8, 572.0], [94.9, 574.0], [95.0, 575.0], [95.1, 577.0], [95.2, 578.0], [95.3, 578.0], [95.4, 579.0], [95.5, 580.0], [95.6, 580.0], [95.7, 581.0], [95.8, 583.0], [95.9, 585.0], [96.0, 586.0], [96.1, 587.0], [96.2, 589.0], [96.3, 590.0], [96.4, 592.0], [96.5, 593.0], [96.6, 595.0], [96.7, 596.0], [96.8, 599.0], [96.9, 600.0], [97.0, 601.0], [97.1, 603.0], [97.2, 604.0], [97.3, 605.0], [97.4, 606.0], [97.5, 607.0], [97.6, 608.0], [97.7, 610.0], [97.8, 611.0], [97.9, 612.0], [98.0, 614.0], [98.1, 615.0], [98.2, 616.0], [98.3, 618.0], [98.4, 619.0], [98.5, 620.0], [98.6, 622.0], [98.7, 624.0], [98.8, 626.0], [98.9, 629.0], [99.0, 632.0], [99.1, 634.0], [99.2, 639.0], [99.3, 646.0], [99.4, 656.0], [99.5, 664.0], [99.6, 679.0], [99.7, 708.0], [99.8, 730.0], [99.9, 762.0], [100.0, 835.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "maxY": 7273.0, "series": [{"data": [[0.0, 240.0], [300.0, 3617.0], [600.0, 469.0], [700.0, 54.0], [100.0, 803.0], [400.0, 2732.0], [200.0, 7273.0], [800.0, 3.0], [500.0, 1763.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 2250.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 14704.0, "series": [{"data": [[0.0, 14704.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 2250.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 42.42926239419604, "minX": 1.79685654E12, "maxY": 50.0, "series": [{"data": [[1.79685654E12, 42.42926239419604], [1.79685666E12, 49.78213194319612], [1.7968566E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685666E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 61.51612903225807, "minX": 2.0, "maxY": 412.33333333333337, "series": [{"data": [[32.0, 177.78378378378375], [33.0, 205.15151515151516], [2.0, 322.5], [34.0, 178.00000000000003], [35.0, 203.72222222222217], [36.0, 189.44827586206898], [37.0, 293.3181818181818], [38.0, 268.91891891891896], [39.0, 199.49999999999997], [40.0, 210.91666666666669], [41.0, 232.84848484848482], [42.0, 257.39393939393943], [43.0, 306.35], [44.0, 342.72727272727275], [45.0, 263.6363636363636], [46.0, 358.7777777777777], [47.0, 376.7096774193548], [48.0, 295.58974358974353], [49.0, 280.40909090909093], [3.0, 268.0], [50.0, 350.22137355992663], [5.0, 270.0], [7.0, 412.33333333333337], [8.0, 113.66666666666667], [9.0, 61.51612903225807], [10.0, 86.6896551724138], [11.0, 114.00000000000003], [12.0, 84.0967741935484], [13.0, 76.52500000000002], [14.0, 92.10714285714288], [15.0, 99.42857142857143], [16.0, 102.68965517241381], [17.0, 136.5], [18.0, 221.1904761904762], [19.0, 128.0263157894737], [20.0, 132.96774193548387], [21.0, 132.00000000000003], [22.0, 136.84375000000003], [23.0, 169.64000000000001], [24.0, 242.0625], [25.0, 275.83333333333337], [26.0, 277.96666666666664], [27.0, 183.54838709677418], [28.0, 166.63888888888889], [29.0, 166.6896551724138], [30.0, 229.21052631578945], [31.0, 263.8484848484848]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.45133891706976, 338.96584876725115]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 9813.733333333334, "minX": 1.79685654E12, "maxY": 37286.4, "series": [{"data": [[1.79685654E12, 15259.45], [1.79685666E12, 25662.916666666668], [1.7968566E12, 37286.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685654E12, 9813.733333333334], [1.79685666E12, 16503.566666666666], [1.7968566E12, 23979.566666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685666E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 288.15900846432885, "minX": 1.79685654E12, "maxY": 370.4897933935422, "series": [{"data": [[1.79685654E12, 288.15900846432885], [1.79685666E12, 323.37371921624947], [1.7968566E12, 370.4897933935422]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685666E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 288.12666263603353, "minX": 1.79685654E12, "maxY": 370.4797723617478, "series": [{"data": [[1.79685654E12, 288.12666263603353], [1.79685666E12, 323.3685062016906], [1.7968566E12, 370.4797723617478]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685666E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685654E12, "maxY": 2.8497581620314394, "series": [{"data": [[1.79685654E12, 2.8497581620314394], [1.79685666E12, 0.0], [1.7968566E12, 1.2286279846591652]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685666E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 26.0, "minX": 1.79685654E12, "maxY": 835.0, "series": [{"data": [[1.79685654E12, 835.0], [1.79685666E12, 674.0], [1.7968566E12, 780.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685654E12, 444.0], [1.79685666E12, 504.0], [1.7968566E12, 557.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685654E12, 651.7299999999996], [1.79685666E12, 620.0], [1.7968566E12, 639.1599999999999]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685654E12, 520.0], [1.79685666E12, 544.0], [1.7968566E12, 592.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685654E12, 26.0], [1.79685666E12, 157.0], [1.7968566E12, 159.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685654E12, 277.0], [1.79685666E12, 283.0], [1.7968566E12, 348.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685666E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 87.0, "minX": 7.0, "maxY": 615.0, "series": [{"data": [[7.0, 516.0], [75.0, 615.0], [85.0, 601.0], [88.0, 521.0], [90.0, 539.0], [91.0, 502.0], [93.0, 543.0], [92.0, 541.0], [99.0, 498.0], [96.0, 471.0], [98.0, 516.0], [97.0, 457.0], [101.0, 493.0], [103.0, 482.0], [100.0, 482.0], [107.0, 524.0], [104.0, 489.5], [109.0, 322.0], [111.0, 458.0], [114.0, 398.5], [117.0, 264.0], [123.0, 299.0], [121.0, 394.0], [120.0, 473.5], [122.0, 481.0], [126.0, 379.5], [125.0, 424.0], [131.0, 345.5], [132.0, 411.0], [128.0, 383.0], [134.0, 390.0], [133.0, 411.0], [137.0, 87.0], [138.0, 378.5], [143.0, 342.0], [141.0, 281.0], [136.0, 345.5], [139.0, 326.0], [149.0, 256.0], [150.0, 172.0], [148.0, 334.5], [144.0, 292.5], [146.0, 309.0], [147.0, 282.0], [151.0, 292.5], [145.0, 374.0], [156.0, 224.0], [158.0, 274.5], [152.0, 322.0], [159.0, 242.0], [155.0, 403.0], [164.0, 283.0], [165.0, 281.5], [160.0, 270.5], [163.0, 266.0], [161.0, 336.0], [174.0, 224.0], [170.0, 310.0], [168.0, 277.0], [169.0, 248.0], [173.0, 239.0], [175.0, 278.0], [176.0, 267.0], [179.0, 282.0], [181.0, 257.0], [183.0, 255.0], [180.0, 246.0], [177.0, 278.0], [182.0, 237.0], [185.0, 264.0], [184.0, 239.0], [186.0, 220.0], [188.0, 257.0], [191.0, 226.0], [198.0, 233.0], [192.0, 231.0], [197.0, 236.0], [206.0, 205.0], [204.0, 228.0], [202.0, 218.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 206.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 87.0, "minX": 7.0, "maxY": 615.0, "series": [{"data": [[7.0, 516.0], [75.0, 615.0], [85.0, 601.0], [88.0, 521.0], [90.0, 539.0], [91.0, 502.0], [93.0, 543.0], [92.0, 541.0], [99.0, 498.0], [96.0, 471.0], [98.0, 516.0], [97.0, 457.0], [101.0, 493.0], [103.0, 482.0], [100.0, 482.0], [107.0, 524.0], [104.0, 489.5], [109.0, 322.0], [111.0, 458.0], [114.0, 398.5], [117.0, 264.0], [123.0, 299.0], [121.0, 394.0], [120.0, 473.5], [122.0, 481.0], [126.0, 379.5], [125.0, 424.0], [131.0, 345.5], [132.0, 411.0], [128.0, 383.0], [134.0, 390.0], [133.0, 411.0], [137.0, 87.0], [138.0, 378.5], [143.0, 342.0], [141.0, 281.0], [136.0, 345.5], [139.0, 326.0], [149.0, 256.0], [150.0, 172.0], [148.0, 334.5], [144.0, 292.5], [146.0, 309.0], [147.0, 282.0], [151.0, 292.5], [145.0, 374.0], [156.0, 224.0], [158.0, 274.5], [152.0, 322.0], [159.0, 242.0], [155.0, 403.0], [164.0, 283.0], [165.0, 281.5], [160.0, 270.5], [163.0, 266.0], [161.0, 336.0], [174.0, 224.0], [170.0, 310.0], [168.0, 277.0], [169.0, 248.0], [173.0, 239.0], [175.0, 278.0], [176.0, 267.0], [179.0, 282.0], [181.0, 257.0], [183.0, 255.0], [180.0, 246.0], [177.0, 278.0], [182.0, 237.0], [185.0, 264.0], [184.0, 239.0], [186.0, 220.0], [188.0, 257.0], [191.0, 226.0], [198.0, 233.0], [192.0, 231.0], [197.0, 236.0], [206.0, 205.0], [204.0, 228.0], [202.0, 218.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 206.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 55.96666666666667, "minX": 1.79685654E12, "maxY": 134.71666666666667, "series": [{"data": [[1.79685654E12, 55.96666666666667], [1.79685666E12, 91.88333333333334], [1.7968566E12, 134.71666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685666E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 55.13333333333333, "minX": 1.79685654E12, "maxY": 134.71666666666667, "series": [{"data": [[1.79685654E12, 55.13333333333333], [1.79685666E12, 92.71666666666667], [1.7968566E12, 134.71666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685666E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 55.13333333333333, "minX": 1.79685654E12, "maxY": 134.71666666666667, "series": [{"data": [[1.79685654E12, 55.13333333333333], [1.79685666E12, 92.71666666666667], [1.7968566E12, 134.71666666666667]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685666E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 55.13333333333333, "minX": 1.79685654E12, "maxY": 134.71666666666667, "series": [{"data": [[1.79685654E12, 55.13333333333333], [1.79685666E12, 92.71666666666667], [1.7968566E12, 134.71666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685666E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

